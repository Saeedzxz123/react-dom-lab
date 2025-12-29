import { Routes, Route } from 'react-router-dom'
import NavBar from './components/navbar'
import MailboxForm from './pages/MailBoxForm'
import MailboxList from './pages/MailBoxList'
import MailboxDetails from './pages/MailBoxDetails'

function App() {
  return (
    <>
      <NavBar />

      <Routes>
        <Route path="/"  element={
            <main> <h1>Post Office</h1></main> } />
        <Route path="/mailboxes" element={<MailboxList />} />
        <Route path="/new-mailbox" element={<MailboxForm />} />
        <Route path="/mailboxes/:mailboxId" element={<MailboxDetails />} />
      </Routes>
    </>
  )
}

export default App
