import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'

function MailboxList() {
  const [mailboxes, setMailboxes] = useState([])

  useEffect(() => {
    axios
      .get(`${import.meta.env.VITE_API_BASE_URL}/mailboxes`)
      .then(res => setMailboxes(res.data))
  }, [])

  return (
    <main>
      <h2>Mailbox List</h2>
      <ul>
        {mailboxes.map(mailbox => (
          <li key={mailbox._id}>
            <Link to={`/mailboxes/${mailbox._id}`}>
              Mailbox #{mailbox._id}
            </Link>
          </li>
        ))}
      </ul>
    </main>
  )
}

export default MailboxList
