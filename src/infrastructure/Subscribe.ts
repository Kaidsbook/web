interface FormData {
  email: string
}

export default async function Subscribe(formData: FormData): Promise<unknown> {
  const res = await fetch(`https://kaidsbook.com/email.php?email=${formData.email}`, {
    method: 'GET',
  })
  const jsonRes = await res.json()
  return jsonRes
}
