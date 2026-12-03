const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.join(__dirname, '..');
const TOPIC_DATA_DIRECTORY = path.join(ROOT, 'js/topics/data');
const TOPIC_DATA_FILES = fs.readdirSync(TOPIC_DATA_DIRECTORY)
    .filter((file) => file.endsWith('.js'))
    .sort();
const INDEX_HTML = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const INDEX_SCRIPTS = [...INDEX_HTML.matchAll(/<script src="([^"]+)"/g)].map((match) => match[1].split('?')[0]);
const TOPIC_DATA_SCRIPTS = INDEX_SCRIPTS.filter((script) => script.startsWith('js/topics/data/'));
const TOPIC_IDS_FROM_INDEX = [
    'kitchen', 'adjectives', 'feelings', 'house', 'bathroom', 'bedroom', 'livingRoom',
    'body', 'summerClothes', 'winterClothes', 'transitionalClothes', 'airport', 'linkingWords',
    'animals', 'colors', 'natureSeasons', 'numbers', 'familyMembers', 'fruits', 'foods',
    'sports', 'professions', 'greetings', 'verbs', 'clothes'
];

function loadTopicCatalog() {
    const window = {};
    const context = vm.createContext({ window });

    for (const relativePath of TOPIC_DATA_SCRIPTS) {
        vm.runInContext(
            fs.readFileSync(path.join(ROOT, relativePath), 'utf8'),
            context,
            { filename: relativePath }
        );
    }

    const aggregatorPath = 'js/topics/topics-data.js';
    vm.runInContext(
        fs.readFileSync(path.join(ROOT, aggregatorPath), 'utf8'),
        context,
        { filename: aggregatorPath }
    );

    return window.TOPICS_DATA;
}

test('every topic data file is loaded by the page before the catalog and topic menu', () => {
    const aggregatorIndex = INDEX_SCRIPTS.indexOf('js/topics/topics-data.js');
    const menuIndex = INDEX_SCRIPTS.indexOf('js/topics/topics-menu.js');

    assert.deepEqual([...TOPIC_DATA_SCRIPTS].sort(), TOPIC_DATA_FILES.map((file) => `js/topics/data/${file}`));
    assert.ok(aggregatorIndex >= 0, 'index.html must load the topic catalog aggregator');
    assert.ok(menuIndex > aggregatorIndex, 'topic menu must load after the catalog aggregator');
    assert.ok(TOPIC_DATA_SCRIPTS.every((script) => INDEX_SCRIPTS.indexOf(script) < aggregatorIndex));
});

test('topic files assemble the complete catalog with the expected volume sizes', () => {
    const catalog = loadTopicCatalog();

    assert.deepEqual(Object.keys(catalog), TOPIC_IDS_FROM_INDEX);
    assert.equal(Object.isFrozen(catalog), true);

    for (const topicId of TOPIC_IDS_FROM_INDEX) {
        const topic = catalog[topicId];
        assert.equal(topic.id, topicId);
        assert.ok(topic.title);
        assert.ok(topic.icon);
        assert.ok(topic.englishVariant);
        assert.deepEqual(Object.keys(topic.levels), ['common', 'advanced']);

        for (const levelId of ['common', 'advanced']) {
            const level = topic.levels[levelId];
            assert.ok(level.volumes.length > 0, `${topicId} ${levelId} should have at least one volume`);
            assert.ok(level.volumeSize > 0, `${topicId} ${levelId} should declare its volume size`);

            for (const volume of level.volumes) {
                assert.equal(volume.words.length, level.volumeSize, `${topicId} ${levelId} ${volume.id} word count`);
                for (const word of volume.words) {
                    assert.ok(word.id, `${topicId} word needs an id`);
                    assert.ok(word.english, `${topicId} word needs English text`);
                    assert.ok(word.portuguese, `${topicId} word needs Portuguese text`);
                    assert.ok(Array.isArray(word.accepted) && word.accepted.length > 0, `${topicId} word needs accepted answers`);
                }
            }
        }
    }
});

test('all active topics use the matching approved 3D icon assets', () => {
    const catalog = loadTopicCatalog();
    const expectedIcons = {
        kitchen: 'images/topics/app-kitchen-objects.png',
        adjectives: 'images/topics/app-adjectives.png',
        feelings: 'images/topics/app-feelings.png',
        house: 'images/topics/app-parts-of-the-house.png',
        bathroom: 'images/topics/app-bathroom-objects.png',
        bedroom: 'images/topics/app-bedroom-objects.png',
        livingRoom: 'images/topics/app-living-room-objects.png',
        body: 'images/topics/app-body-parts.png',
        summerClothes: 'images/topics/app-summer-clothes.png',
        winterClothes: 'images/topics/app-winter-clothes.png',
        transitionalClothes: 'images/topics/app-spring-autumn-clothes.png',
        airport: 'images/topics/app-airport-vocabulary.png',
        linkingWords: 'images/topics/app-linking-words.png',
        animals: 'images/topics/app-animals.png',
        colors: 'images/topics/app-colors.png',
        natureSeasons: 'images/topics/app-nature-seasons.png',
        numbers: 'images/topics/app-numbers.png',
        familyMembers: 'images/topics/app-family-members.png',
        fruits: 'images/topics/app-fruits.png',
        foods: 'images/topics/app-foods.png',
        sports: 'images/topics/app-sports.png',
        professions: 'images/topics/app-professions.png',
        greetings: 'images/topics/app-greetings.png',
        verbs: 'images/topics/app-verbs-run-eat-read.png',
        clothes: 'images/topics/app-clothes.png'
    };

    assert.deepEqual(Object.keys(catalog), Object.keys(expectedIcons));
    for (const [topicId, iconPath] of Object.entries(expectedIcons)) {
        assert.equal(catalog[topicId].icon, iconPath, `${topicId} should use its approved icon`);
        assert.ok(fs.existsSync(path.join(ROOT, iconPath)), `${iconPath} should exist`);
    }
});

test('topic catalog reports missing topic files instead of silently using a partial list', () => {
    const window = { ENL_TOPIC_DATA_PARTS: { kitchen: {} } };
    const context = vm.createContext({ window });
    const aggregatorPath = 'js/topics/topics-data.js';
    const aggregator = fs.readFileSync(path.join(ROOT, aggregatorPath), 'utf8');

    assert.throws(
        () => vm.runInContext(aggregator, context, { filename: aggregatorPath }),
        /Topic data is missing:/
    );
});
