// Contoh Jenkins pipeline untuk web (Next.js).
// Node 22 sudah terpasang di image Jenkins (lihat ../jenkins/Dockerfile).
pipeline {
  agent any

  options {
    timestamps()
    timeout(time: 15, unit: 'MINUTES')
    disableConcurrentBuilds()
  }

  environment {
    CI = 'true'
    NODE_ENV = 'production' // hanya dipakai saat build
  }

  stages {
    stage('Install') {
      steps {
        // devDependencies tetap perlu untuk test & typecheck
        sh 'NODE_ENV=development npm ci'
      }
    }

    stage('Typecheck') {
      steps {
        sh 'npx next typegen && npx tsc --noEmit'
      }
    }

    stage('Unit Test') {
      steps {
        sh 'NODE_ENV=test npm test -- --ci'
      }
    }

    stage('Build') {
      steps {
        sh 'npm run build'
      }
    }

    stage('Deploy') {
      // Hanya deploy dari branch main
      when { branch 'main' }
      steps {
        echo 'TODO: isi langkah deploy (mis. rsync/scp ke server, docker push, atau Vercel CLI)'
        // contoh:
        // sh 'npx vercel deploy --prod --token $VERCEL_TOKEN'
      }
    }
  }

  post {
    success { echo 'Pipeline sukses' }
    failure { echo 'Pipeline gagal' }
    always  { cleanWs() }
  }
}
