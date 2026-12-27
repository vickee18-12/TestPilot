pipeline {
    agent any

    options {
        timestamps()
        timeout(time: 30, unit: 'MINUTES')
    }

    tools {
        nodejs 'NodeJS-24'
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                bat 'npm ci'
            }
        }

        stage('Install Playwright Browsers') {
            steps {
                bat 'npx playwright install'
            }
        }

        stage('Execute Playwright Tests') {
            steps {
                bat 'npm test'
            }
        }
    }

    post {
        always {
            junit testResults: 'reports/junit/results.xml',
                  allowEmptyResults: true

            archiveArtifacts artifacts: 'reports/**/*, test-results/**/*',
                             allowEmptyArchive: true
        }
    }
}
