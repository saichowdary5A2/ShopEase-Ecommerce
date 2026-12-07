pipeline {
    agent any

    tools {
        // Configure a Maven installation named "Maven3" in
        // Jenkins: Manage Jenkins -> Tools, or remove this block
        // if Maven is already available on the agent PATH.
        maven 'Maven3'
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Verify project') {
            steps {
                sh 'test -f pom.xml'
                sh 'test -f src/main/webapp/index.html'
            }
        }

        stage('Build WAR') {
            steps {
                sh 'mvn -B clean package'
            }
        }

        stage('Archive artifact') {
            steps {
                archiveArtifacts artifacts: 'target/ShopEase.war', fingerprint: true
            }
        }
    }

    post {
        success {
            echo 'Build successful. Deploy target/ShopEase.war to your Tomcat webapps directory.'
        }
    }
}
