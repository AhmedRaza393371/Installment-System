// Lightweight mock API data for frontend development

const customers = [
  { id: 1, name: 'Aisha Khan', phone: '555-0101', outstanding: 1200 },
  { id: 2, name: 'Bilal Ahmed', phone: '555-0102', outstanding: 300 },
  { id: 3, name: 'Carla Gomez', phone: '555-0103', outstanding: 0 },
]

const agents = [
  { id: 1, name: 'Demo Admin', phone: '555-0001' },
  { id: 2, name: 'Demo Agent', phone: '555-0002' }
]

export function createAgent({ name, phone }){
  const id = agents.length ? Math.max(...agents.map(a=>a.id)) + 1 : 1
  const entry = { id, name, phone }
  agents.push(entry)
  try{ window.dispatchEvent(new Event('dataChanged')) }catch(e){}
  return Promise.resolve(entry)
}

export function updateAgent(id, { name, phone }){
  const idx = agents.findIndex(a=>a.id === id)
  if(idx === -1) return Promise.reject(new Error('Agent not found'))
  agents[idx] = { ...agents[idx], name, phone }
  try{ window.dispatchEvent(new Event('dataChanged')) }catch(e){}
  return Promise.resolve(agents[idx])
}

export function deleteAgent(id){
  const idx = agents.findIndex(a=>a.id === id)
  if(idx === -1) return Promise.reject(new Error('Agent not found'))
  const rem = agents.splice(idx,1)[0]
  try{ window.dispatchEvent(new Event('dataChanged')) }catch(e){}
  return Promise.resolve(rem)
}

const installments = [
  { id: 1, customerId: 1, dueDate: '2025-10-20', amount: 300, status: 'due' },
  { id: 2, customerId: 2, dueDate: '2025-10-15', amount: 100, status: 'late' },
]

const collections = [
  { id: 1, installmentId: 2, agentId: 2, amount: 100, paidAt: '2025-10-12T10:00:00Z', method: 'Cash' }
]

const activities = [
  { id: 1, agentId: 2, action: 'Collected payment', meta: { amount: 100, customer: 'Bilal Ahmed' }, timestamp: '2025-10-12T10:00:00Z' },
  { id: 2, agentId: 2, action: 'Visited customer', meta: { customer: 'Aisha Khan' }, timestamp: '2025-10-11T14:30:00Z' },
]

export function fetchCustomers(){
  return Promise.resolve(customers)
}

export function searchCustomers(q){
  if(!q) return Promise.resolve(customers)
  const s = q.toLowerCase()
  return Promise.resolve(customers.filter(c => c.name.toLowerCase().includes(s) || String(c.id) === q))
}

export function createCustomer({ name, phone, outstanding = 0 }){
  const id = customers.length ? Math.max(...customers.map(c=>c.id)) + 1 : 1
  const entry = { id, name, phone, outstanding }
  customers.push(entry)
  try{ window.dispatchEvent(new Event('dataChanged')) }catch(e){}
  return Promise.resolve(entry)
}

export function deleteCustomer(id){
  const idx = customers.findIndex(c => c.id === id)
  if(idx === -1) return Promise.reject(new Error('Customer not found'))
  const removed = customers.splice(idx,1)[0]
  // also remove related installments and collections
  for(let i = installments.length -1; i>=0; i--){ if(installments[i].customerId === id) installments.splice(i,1) }
  for(let i = collections.length -1; i>=0; i--){ if(installments.find(it=>it.id === collections[i].installmentId) == null) collections.splice(i,1) }
  try{ window.dispatchEvent(new Event('dataChanged')) }catch(e){}
  return Promise.resolve(removed)
}

export function updateCustomer(id, { name, phone, outstanding }){
  const idx = customers.findIndex(c => c.id === id)
  if(idx === -1) return Promise.reject(new Error('Customer not found'))
  customers[idx] = { ...customers[idx], name, phone, outstanding }
  try{ window.dispatchEvent(new Event('dataChanged')) }catch(e){}
  return Promise.resolve(customers[idx])
}

export function getCustomerById(id){
  return Promise.resolve(customers.find(c => c.id === id))
}


export function fetchInstallments(){
  return Promise.resolve(installments)
}

export function fetchAgents(){
  return Promise.resolve(agents)
}

export function fetchCollections(){
  return Promise.resolve(collections)
}

export function fetchActivities(){
  return Promise.resolve(activities)
}

export function recordCollection({ installmentId, agentId, amount, method }){
  const id = collections.length ? Math.max(...collections.map(c=>c.id)) + 1 : 1
  const paidAt = arguments[0].paidAt || new Date().toISOString()
  const notes = arguments[0].notes || ''
  const entry = { id, installmentId, agentId, amount, method, paidAt, notes }
  collections.unshift(entry)

  // update installment paidAmount/status if installment exists
  const instIdx = installments.findIndex(i => i.id === installmentId)
  if(instIdx !== -1){
    installments[instIdx].paidAmount = (installments[instIdx].paidAmount || 0) + amount
    if(installments[instIdx].paidAmount >= installments[instIdx].amount) installments[instIdx].status = 'paid'
    else installments[instIdx].status = 'partial'
  }

  // update customer outstanding
  const inst = installments.find(i => i.id === installmentId)
  if(inst){
    const cust = customers.find(c => c.id === inst.customerId)
    if(cust){
      cust.outstanding = Math.max(0, (cust.outstanding || 0) - amount)
    }
  }

  try{ window.dispatchEvent(new Event('dataChanged')) }catch(e){}
  return Promise.resolve(entry)
}

export function deleteCollection(id){
  const idx = collections.findIndex(c => c.id === id)
  if(idx === -1) return Promise.reject(new Error('Collection not found'))
  const removed = collections.splice(idx,1)[0]
  try{ window.dispatchEvent(new Event('dataChanged')) }catch(e){}
  return Promise.resolve(removed)
}

export function createInstallment({ customerId, dueDate, amount }){
  const id = installments.length ? Math.max(...installments.map(i=>i.id)) + 1 : 1
  const entry = { id, customerId, dueDate, amount, status: 'due' }
  installments.push(entry)
  try{ window.dispatchEvent(new Event('dataChanged')) }catch(e){}
  return Promise.resolve(entry)
}

export function updateInstallment(id, { dueDate, amount, status }){
  const idx = installments.findIndex(i => i.id === id)
  if(idx === -1) return Promise.reject(new Error('Installment not found'))
  installments[idx] = { ...installments[idx], dueDate, amount, status }
  try{ window.dispatchEvent(new Event('dataChanged')) }catch(e){}
  return Promise.resolve(installments[idx])
}

export function deleteInstallment(id){
  const idx = installments.findIndex(i => i.id === id)
  if(idx === -1) return Promise.reject(new Error('Installment not found'))
  const removed = installments.splice(idx, 1)[0]
  try{ window.dispatchEvent(new Event('dataChanged')) }catch(e){}
  return Promise.resolve(removed)
}

export function searchInstallments(customerId){
  return Promise.resolve(installments.filter(i => i.customerId === customerId))
}

// lightweight stats used by right widgets
export function fetchStats(){
  const totalCollected = collections.reduce((s,c)=> s + (c.amount || 0), 0)
  const dueCount = installments.filter(i => i.status === 'due').length
  const customersWithOutstanding = customers.filter(c => c.outstanding > 0).length
  const totalAgents = agents.length
  return Promise.resolve({ totalCollected, dueCount, customersWithOutstanding, totalAgents })
}

export function fetchNotifications(limit = 5){
  // reuse activities as notifications (most recent)
  const sorted = activities.slice().sort((a,b)=> new Date(b.timestamp) - new Date(a.timestamp))
  return Promise.resolve(sorted.slice(0, limit))
}

// --- Payment configuration, gateways, reminders, plans, receipts, reversals, analytics ---

const paymentConfig = {
  methods: {
    Cash: true,
    Check: false,
    'Bank Transfer': true,
    Card: false,
    Wallet: true,
  },
}

const gateways = [
  { id: 1, name: 'Sandbox Pay', provider: 'sandbox', credentials: { apiKey: 'sk_test_demo' }, enabled: true },
]

const reminderSchedules = [
  { id: 1, name: '7 days before', daysBefore: 7, enabled: true },
  { id: 2, name: '1 day before', daysBefore: 1, enabled: true },
]

const reminderTemplates = [
  { id: 1, name: 'Default SMS', channel: 'sms', content: 'Dear {{name}}, your payment of ${{amount}} is due on {{dueDate}}.' },
]

const reminderLogs = []

const paymentPlans = []

const receiptTemplates = [
  { id: 1, name: 'Default Receipt', channel: 'email', content: 'Thank you {{name}} for your payment of ${{amount}}.' }
]

const receiptsLog = []

const reversals = []

// Payment Config API
export function fetchPaymentConfig(){
  return Promise.resolve({ ...paymentConfig })
}

export function updatePaymentConfig(newConfig){
  paymentConfig.methods = { ...paymentConfig.methods, ...(newConfig.methods || {}) }
  try{ window.dispatchEvent(new Event('dataChanged')) }catch(e){}
  return Promise.resolve(paymentConfig)
}

// Gateways
export function fetchGateways(){ return Promise.resolve(gateways) }
export function createGateway(payload){ const id = gateways.length ? Math.max(...gateways.map(g=>g.id))+1 : 1; const g = { id, ...payload }; gateways.push(g); try{ window.dispatchEvent(new Event('dataChanged')) }catch(e){}; return Promise.resolve(g) }
export function updateGateway(id, payload){ const idx = gateways.findIndex(g=>g.id===id); if(idx===-1) return Promise.reject(new Error('Gateway not found')); gateways[idx] = { ...gateways[idx], ...payload }; try{ window.dispatchEvent(new Event('dataChanged')) }catch(e){}; return Promise.resolve(gateways[idx]) }
export function deleteGateway(id){ const idx = gateways.findIndex(g=>g.id===id); if(idx===-1) return Promise.reject(new Error('Gateway not found')); const rem = gateways.splice(idx,1)[0]; try{ window.dispatchEvent(new Event('dataChanged')) }catch(e){}; return Promise.resolve(rem) }

// Reminders
export function fetchReminderSchedules(){ return Promise.resolve(reminderSchedules) }
export function createReminderSchedule(payload){ const id = reminderSchedules.length ? Math.max(...reminderSchedules.map(r=>r.id))+1 : 1; const r = { id, ...payload }; reminderSchedules.push(r); try{ window.dispatchEvent(new Event('dataChanged')) }catch(e){}; return Promise.resolve(r) }
export function updateReminderSchedule(id, payload){ const idx = reminderSchedules.findIndex(r=>r.id===id); if(idx===-1) return Promise.reject(new Error('Schedule not found')); reminderSchedules[idx] = { ...reminderSchedules[idx], ...payload }; try{ window.dispatchEvent(new Event('dataChanged')) }catch(e){}; return Promise.resolve(reminderSchedules[idx]) }
export function deleteReminderSchedule(id){ const idx = reminderSchedules.findIndex(r=>r.id===id); if(idx===-1) return Promise.reject(new Error('Schedule not found')); const rem = reminderSchedules.splice(idx,1)[0]; try{ window.dispatchEvent(new Event('dataChanged')) }catch(e){}; return Promise.resolve(rem) }

export function fetchReminderTemplates(){ return Promise.resolve(reminderTemplates) }
export function createReminderTemplate(payload){ const id = reminderTemplates.length ? Math.max(...reminderTemplates.map(t=>t.id))+1 : 1; const t = { id, ...payload }; reminderTemplates.push(t); try{ window.dispatchEvent(new Event('dataChanged')) }catch(e){}; return Promise.resolve(t)}
export function updateReminderTemplate(id, payload){ const idx = reminderTemplates.findIndex(t=>t.id===id); if(idx===-1) return Promise.reject(new Error('Template not found')); reminderTemplates[idx] = { ...reminderTemplates[idx], ...payload }; try{ window.dispatchEvent(new Event('dataChanged')) }catch(e){}; return Promise.resolve(reminderTemplates[idx]) }
export function deleteReminderTemplate(id){ const idx = reminderTemplates.findIndex(t=>t.id===id); if(idx===-1) return Promise.reject(new Error('Template not found')); const rem = reminderTemplates.splice(idx,1)[0]; try{ window.dispatchEvent(new Event('dataChanged')) }catch(e){}; return Promise.resolve(rem) }

// Simulate sending reminders (very lightweight)
export function sendReminderNow({ templateId, scheduleId, sample = false }){
  const template = reminderTemplates.find(t=>t.id === templateId)
  const schedule = reminderSchedules.find(s=>s.id === scheduleId)
  if(!template || !schedule) return Promise.reject(new Error('Template or schedule not found'))
  const targets = sample ? customers.slice(0,3) : customers
  const results = targets.map(c => {
    const status = Math.random() > 0.05 ? 'sent' : 'bounced'
    const log = { id: reminderLogs.length ? Math.max(...reminderLogs.map(l=>l.id))+1 : 1, customerId: c.id, templateId, scheduleId, status, at: new Date().toISOString() }
    reminderLogs.push(log)
    activities.push({ id: activities.length ? Math.max(...activities.map(a=>a.id))+1 : 1, agentId: 0, action: 'Reminder sent', meta: { customer: c.name, status }, timestamp: log.at })
    return log
  })
  try{ window.dispatchEvent(new Event('dataChanged')) }catch(e){}
  return Promise.resolve(results)
}

export function fetchReminderLogs(){ return Promise.resolve(reminderLogs.slice().reverse()) }

// Agent confirmation of reminder (lightweight)
export function createReminderConfirmation({ customerId, agentId, scheduleId, templateId }){
  const id = reminderLogs.length ? Math.max(...reminderLogs.map(l=>l.id))+1 : 1
  const entry = { id, customerId, agentId, scheduleId, templateId, status: 'confirmed', at: new Date().toISOString() }
  reminderLogs.push(entry)
  activities.push({ id: activities.length ? Math.max(...activities.map(a=>a.id))+1 : 1, agentId, action: 'Reminder confirmed by agent', meta: { customerId }, timestamp: entry.at })
  try{ window.dispatchEvent(new Event('dataChanged')) }catch(e){}
  return Promise.resolve(entry)
}

// Payment Plans
export function fetchPaymentPlans(){ return Promise.resolve(paymentPlans) }
export function createPaymentPlan(payload){ const id = paymentPlans.length ? Math.max(...paymentPlans.map(p=>p.id))+1 : 1; const plan = { id, ...payload }; paymentPlans.push(plan); try{ window.dispatchEvent(new Event('dataChanged')) }catch(e){}; return Promise.resolve(plan) }
export function applyPaymentPlanToCustomer(planId, customerId){ const plan = paymentPlans.find(p=>p.id===planId); const cust = customers.find(c=>c.id===customerId); if(!plan || !cust) return Promise.reject(new Error('Plan or customer not found'))
  // generate installments according to plan.frequency and plan.count
  const generated = []
  const start = new Date()
  for(let i=0;i<(plan.count||3);i++){
    const iid = installments.length ? Math.max(...installments.map(x=>x.id)) + 1 : 1
    const due = new Date(start); due.setDate(due.getDate() + (i * (plan.intervalDays || 30)))
    const inst = { id: iid, customerId, dueDate: due.toISOString().slice(0,10), amount: plan.amount || 100, status: 'due' }
    installments.push(inst)
    generated.push(inst)
  }
  try{ window.dispatchEvent(new Event('dataChanged')) }catch(e){}
  return Promise.resolve(generated)
}

// Receipts
export function fetchReceiptTemplates(){ return Promise.resolve(receiptTemplates) }
export function createReceiptTemplate(payload){ const id = receiptTemplates.length ? Math.max(...receiptTemplates.map(r=>r.id))+1 : 1; const t = { id, ...payload }; receiptTemplates.push(t); try{ window.dispatchEvent(new Event('dataChanged')) }catch(e){}; return Promise.resolve(t) }
export function sendReceipt({ templateId, customerId, collectionId }){
  const t = receiptTemplates.find(x=>x.id===templateId)
  const c = customers.find(x=>x.id===customerId)
  const entry = { id: receiptsLog.length ? Math.max(...receiptsLog.map(r=>r.id))+1 : 1, templateId, customerId, collectionId, at: new Date().toISOString(), status: 'sent' }
  receiptsLog.push(entry)
  try{ window.dispatchEvent(new Event('dataChanged')) }catch(e){}
  return Promise.resolve(entry)
}
export function fetchReceiptsLog(){ return Promise.resolve(receiptsLog.slice().reverse()) }

// Reversals
export function createReversalRequest({ collectionId, customerId, amount, reason }){
  const id = reversals.length ? Math.max(...reversals.map(r=>r.id))+1 : 1
  const entry = { id, collectionId, customerId, amount, reason, status: 'pending', requestedAt: new Date().toISOString() }
  reversals.push(entry)
  try{ window.dispatchEvent(new Event('dataChanged')) }catch(e){}
  return Promise.resolve(entry)
}
export function fetchReversalRequests(){ return Promise.resolve(reversals.slice().reverse()) }
export function processReversal(id, { approve = false, adminId = 0 } = {}){
  const idx = reversals.findIndex(r=>r.id===id)
  if(idx === -1) return Promise.reject(new Error('Reversal not found'))
  reversals[idx].status = approve ? 'approved' : 'rejected'
  reversals[idx].processedAt = new Date().toISOString()
  reversals[idx].processedBy = adminId
  if(approve){
    // create a negative collection entry representing refund for reporting
    const colId = collections.length ? Math.max(...collections.map(c=>c.id))+1 : 1
    collections.unshift({ id: colId, installmentId: reversals[idx].collectionId, agentId: adminId, amount: -Math.abs(reversals[idx].amount), paidAt: new Date().toISOString(), method: 'refund' })
  }
  try{ window.dispatchEvent(new Event('dataChanged')) }catch(e){}
  return Promise.resolve(reversals[idx])
}

// Analytics helpers
export function collectionsReport({ startDate, endDate } = {}){
  // return aggregate totals and CSV-friendly rows
  const rows = collections.map(c => ({ id: c.id, installmentId: c.installmentId, amount: c.amount, paidAt: c.paidAt, method: c.method }))
  const total = rows.reduce((s,r)=> s + (r.amount||0), 0)
  return Promise.resolve({ total, rows })
}

export function exportCollectionsCSV(){
  const { rows } = { rows: collections.map(c=>({ id: c.id, installmentId: c.installmentId, amount: c.amount, paidAt: c.paidAt, method: c.method })) }
  const header = ['id','installmentId','amount','paidAt','method']
  const csv = [header.join(',')].concat(rows.map(r => `${r.id},${r.installmentId},${r.amount},${r.paidAt},${r.method}`)).join('\n')
  return Promise.resolve(csv)
}

// Demo seeding helpers
export function clearDemoData(){
  // keep the original small set or reset arrays to empty demo baseline
  customers.length = 0
  installments.length = 0
  collections.length = 0
  activities.length = 0
  // add a minimal baseline customer so UI isn't empty when cleared
  customers.push({ id: 1, name: 'Aisha Khan', phone: '555-0101', outstanding: 1200 })
  try{ window.dispatchEvent(new Event('dataChanged')) }catch(e){}
  return Promise.resolve(true)
}

export function seedDemoData(count = 50){
  // deterministic simple seeded data for the demo
  clearDemoData()
  // ensure agents exist
  agents.length = 0
  agents.push({ id: 1, name: 'Demo Admin', phone: '555-0001' })
  agents.push({ id: 2, name: 'Demo Agent', phone: '555-0002' })
  const names = ['Aisha Khan','Bilal Ahmed','Carla Gomez','Diego Silva','Elena Petrova','Fatima Noor','George Li','Hana Yoon','Ibrahim Musa','Jamal Khan']
  let cid = 1
  for(let i=0;i<count;i++){
    const name = `${names[i % names.length]} ${Math.floor(i/10)+1}`
    const phone = `555-${1000 + i}`
    const outstanding = Math.floor(Math.random()*1500)
    const c = { id: ++cid, name, phone, outstanding }
    customers.push(c)
    // some installments per customer
    const installmentsCount = 2 + (i % 4)
    for(let j=0;j<installmentsCount;j++){
      const iid = installments.length ? Math.max(...installments.map(x=>x.id)) + 1 : 1
      const due = new Date(); due.setDate(due.getDate() + (j*7) - (i%5))
      installments.push({ id: iid, customerId: c.id, dueDate: due.toISOString().slice(0,10), amount: 50 + ((i+j)%10)*10, status: (Math.random() > 0.8 ? 'late' : 'due') })
    }
    // occasional collection — spread across last 6 months for demo charts
    if(Math.random() > 0.5){
      const someInst = installments.filter(it => it.customerId === c.id)[0]
      if(someInst){
        const colId = collections.length ? Math.max(...collections.map(x=>x.id)) + 1 : 1
        // pick a random month offset within last 6 months
        const monthOffset = Math.floor(Math.random()*6)
        const paidAt = new Date(); paidAt.setMonth(paidAt.getMonth() - monthOffset)
        // vary day
        paidAt.setDate(1 + Math.floor(Math.random()*24))
        collections.push({ id: colId, installmentId: someInst.id, agentId: 2, amount: someInst.amount, paidAt: paidAt.toISOString(), method: 'Cash' })
        activities.push({ id: activities.length ? Math.max(...activities.map(a=>a.id)) + 1 : 1, agentId: 2, action: 'Collected payment', meta: { amount: someInst.amount, customer: c.name }, timestamp: paidAt.toISOString() })
      }
    }
  }
  try{ window.dispatchEvent(new Event('dataChanged')) }catch(e){}
  return Promise.resolve(true)
}
