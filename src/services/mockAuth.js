// Simple mock auth to switch between 'agent' and 'admin' roles during frontend development
// Keep the mock role in localStorage so role selection survives reload/navigation
const STORAGE_KEY = 'mock-role'

function makeUserForRole(role){
  return { id: role === 'agent' ? 2 : 1, name: role === 'agent' ? 'Demo Agent' : 'Demo Admin', role }
}

let currentUser = (() => {
  try{
    const saved = localStorage.getItem(STORAGE_KEY)
    if(saved) return makeUserForRole(saved)
  }catch(e){}
  return makeUserForRole('agent')
})()

export function loginAs(role = 'agent'){
  try{ localStorage.setItem(STORAGE_KEY, role) }catch(e){}
  currentUser = makeUserForRole(role)
  return Promise.resolve(currentUser)
}

export function getCurrentUser(){
  return currentUser
}

export function logout(){
  try{ localStorage.removeItem(STORAGE_KEY) }catch(e){}
  currentUser = null
}
