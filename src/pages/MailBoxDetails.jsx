import { useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import axios from 'axios'

function MailboxDetails() {
  const { mailboxId } = useParams()
  const [mailbox, setMailbox] = useState(null)

  useEffect(() => {
    axios
      .get(`${import.meta.env.VITE_API_BASE_URL}/mailboxes/${mailboxId}`)
      .then(res => setMailbox(res.data))
  }, [mailboxId])

  if (!mailbox) return <p>Loading...</p>

  return (
    <main>
      <h2>Mailbox Details</h2>
      <p>Box Owner: {mailbox.boxOwner}</p>
      <p>Box Size: {mailbox.size}</p>
      <p>Box Number: {mailbox._id}</p>
    </main>
  )
}

export default MailboxDetails
