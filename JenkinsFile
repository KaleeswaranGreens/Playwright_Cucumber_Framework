pipeline {

    agent any

    environment {
        CI = 'true'
    }

    stages {

        stage('Git Checkout') {

            steps {

                echo 'Downloading project from GitHub'

                checkout scm
            }
        }

        stage('Node and npm Version') {

            steps {

                bat 'node -v'

                bat 'npm -v'
            }
        }

        stage('Install Dependencies') {

            steps {

                echo 'Installing npm dependencies'

                bat 'npm ci'
            }
        }

        stage('Install Playwright Browser') {

            steps {

                echo 'Installing Chromium browser'

                bat 'npx playwright install chromium'
            }
        }

        stage('Execute Cucumber Tests') {

            steps {

                echo 'Running Playwright Cucumber Tests'

                bat 'npm run test:cucumber'
            }
        }

    }

    post {

        always {

            junit allowEmptyResults: true,
                  testResults: 'Reports/CucumberXMLReport.xml'

            archiveArtifacts artifacts:
                'Reports/*.html,Reports/*.json,allure-results/**',
                allowEmptyArchive: true
        }

        success {

            echo 'Automation Execution Successful'
        }

        failure {

            echo 'Automation Execution Failed'
        }

    }

}