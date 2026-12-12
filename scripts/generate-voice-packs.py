"""Generate seekable MP3 packs from the project vocabulary and Piper voices."""
import json
import pathlib
import subprocess
import sys
import tempfile
import wave
from piper import PiperVoice
from piper.config import PiperConfig
from piper.voice import ESPEAK_DATA_DIR
import onnxruntime

locale, model, text_file, output = sys.argv[1:]
words = json.loads(pathlib.Path(text_file).read_text(encoding='utf-8'))[locale]
directory = pathlib.Path(output) / locale
directory.mkdir(parents=True, exist_ok=True)
session_options = onnxruntime.SessionOptions()
session_options.intra_op_num_threads = 2
session_options.inter_op_num_threads = 1
voice = PiperVoice(
    config=PiperConfig.from_dict(json.loads(pathlib.Path(model + '.json').read_text(encoding='utf-8'))),
    session=onnxruntime.InferenceSession(model, sess_options=session_options, providers=['CPUExecutionProvider']),
    espeak_data_dir=pathlib.Path(ESPEAK_DATA_DIR), download_dir=pathlib.Path.cwd())
rate = voice.config.sample_rate
manifest = {}
batch_size = 80
for batch_start in range(0, len(words), batch_size):
    batch = words[batch_start:batch_start + batch_size]
    name = f'{batch_start // batch_size:04}.mp3'
    pack = directory / name
    meta = directory / (name + '.json')
    if pack.exists() and meta.exists():
        manifest.update(json.loads(meta.read_text(encoding='utf-8')))
        continue
    entries = {}
    samples = 0
    with tempfile.TemporaryDirectory() as tmp:
        wav_path = str(pathlib.Path(tmp) / 'pack.wav')
        with wave.open(wav_path, 'wb') as wav:
            wav.setparams((1, 2, rate, 0, 'NONE', 'not compressed'))
            for word in batch:
                chunks = list(voice.synthesize(word))
                raw = b''.join(chunk.audio_int16_bytes for chunk in chunks)
                if not raw:
                    raise ValueError(f'Empty synthesis: {locale}: {word!r}')
                start = samples / rate
                wav.writeframesraw(raw)
                samples += len(raw) // 2
                entries[word] = [name, round(start, 5), round(samples / rate, 5)]
                silence = b'\0\0' * int(rate * .20)
                wav.writeframesraw(silence)
                samples += len(silence) // 2
        subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', wav_path, '-ac', '1', '-b:a', '32k', str(pack)], check=True)
    meta.write_text(json.dumps(entries, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
    manifest.update(entries)
    print(f'{locale}: {min(batch_start + batch_size, len(words))}/{len(words)}', flush=True)
(directory / 'manifest.json').write_text(json.dumps(manifest, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
