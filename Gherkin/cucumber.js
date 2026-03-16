module.exports = {
    paths: ['features/**/*.feature'],
    require: [
            'features/support/**/*.js',
            'features/step_definitions/**/*.js'
        ],
    format: ['progress'],
    formatOptions: {snippetInterface: 'async-await'},
    publishQuiet: true
}