import { useState } from 'react'
import axios from 'axios'

function MailboxForm() {
  const [formData, setFormData] = useState({
    boxOwner: '',
    size: 'Small',
  })

  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  function handleSubmit(e) {
    e.preventDefault()

    axios.post(
      `${import.meta.env.VITE_API_BASE_URL}/mailboxes`,
      formData
    )
  }

  return (
    <main>
      <h2>New Mailbox</h2>

      <form onSubmit={handleSubmit}>
        <label>
          Box Owner:
          <input
            name="boxOwner"
            value={formData.boxOwner}
            onChange={handleChange}
          />
        </label>

        <label>
          Size:
          <select name="size" value={formData.size} onChange={handleChange}>
            <option value="Small">Small</option>
            <option value="Medium">Medium</option>
            <option value="Large">Large</option>
          </select>
        </label>

        <button type="submit">Create Mailbox</button>
      </form>
    </main>
  )
}

export default MailboxForm
