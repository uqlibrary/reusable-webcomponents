const prettierRecommended = require('eslint-plugin-prettier/recommended');

module.exports = [
    {
        ignores: [
            '**/mock/**',
            '**/.idea/**',
            '**/.vscode/**',
            '**/dist/**',
            '**/node_modules/**',
            'src/UQSiteHeader/js/uqds.min.js',
        ],
    },
    prettierRecommended,
];
