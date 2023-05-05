import Link from "next/link"
import { FormEvent } from "react"
import styles from "../styles/Home.module.css"

const PageWithJSbasedForm = () => {
  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    const form = event.target as HTMLFormElement

    const data = {
      first: form.first.value as string,
      last: form.last.value as string,
    }

    const response = await fetch('/api/form', {
      body: JSON.stringify(data),
      headers: {
        'Content-Type': 'application/json',
      },
      method: 'POST',
    })

    const result = await response.json()
    alert(`Is this your full name: ${result.data}`)
  }
  return (
    <div className="container">
      <h1 className={styles.title}>
        Form <Link href={'/'}>with</Link> JavaScript.
      </h1>
      <form onSubmit={handleSubmit}>
        <label htmlFor="first">First Name</label>
        <input type="text" id="first" name="first" required/>
        <label htmlFor="last">Last Name</label>
        <input type="text" id="last" name="last" required/>
        <button type="submit">Submit</button>
      </form>
    </div>
  )
}

export default PageWithJSbasedForm;