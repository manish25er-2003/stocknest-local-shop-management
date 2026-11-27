import process from 'node:process'
import { applicationDefault, initializeApp } from 'firebase-admin/app'
import { getAuth } from 'firebase-admin/auth'

async function setUserRole() {
  const [email, role, ...extraArguments] = process.argv.slice(2)
  if (!email || !['admin', 'user'].includes(role) || extraArguments.length) {
    throw new Error('Usage: npm run set-user-role -- <email> <admin|user>')
  }

  const projectId = process.env.FIREBASE_PROJECT_ID
  if (!projectId) {
    throw new Error('Set FIREBASE_PROJECT_ID to the Firebase project before running this command.')
  }

  initializeApp({
    credential: applicationDefault(),
    projectId,
  })

  const auth = getAuth()
  const user = await auth.getUserByEmail(email)
  const customClaims = { ...user.customClaims, role }
  await auth.setCustomUserClaims(user.uid, customClaims)

  console.info(`Set the ${role} role for ${email} in Firebase project ${projectId}.`)
  console.info('The account must sign out and sign in again before the new role is available.')
}

setUserRole().catch((error) => {
  console.error('Could not set the Firebase account role.', error.message)
  process.exitCode = 1
})
