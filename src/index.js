import Fastify from "fastify"
import argon2 from "argon2"
import {pool} from "./utils/pg.js"
const app=Fastify()

//SIGNUP
app.post("/signup", async (req, res) => {
  const { email, password, name, is_admin } = req.body

  try {
    const existing = await pool.query(
      "select * from users where email = $1",
      [email.toLowerCase()]
    )

    if (existing.rows.length > 0) {
      res.status(400)
      return { message: `${email} allaqachon mavjud.` }
    }

    const hashedPassword = await argon2.hash(password)

    await pool.query(
      `insert into users (name, email, password,is_admin)
       values ($1, $2, $3, $4)`,
      [name, email.toLowerCase(), hashedPassword,is_admin]
    )

    res.status(201)
    return { ok: true,
       email:email,
       name:name}

  } catch (err) {
    console.error(err)
    return { message: "Server eror" }
  }
})







///LOGIN

app.post("/login", async (req, res) => {
  let { email, password } = req.body
  email = email.toLowerCase()

  try {
    
    const result = await pool.query(
      "select * from users where email = $1 and is_admin=true",
      [email]
    )

    if (result.rows.length == 0) {
      return { message: `${email} mavjud emas.` }
    }

    const user = result.rows[0]

    

    const isMatch = await argon2.verify(user.password, password)

    if (!isMatch) {
      res.status(401)
      return { message: "Notog'ri parol." }
    }

    res.status(200)
    return {
      id:user.id,
      name: user.name,
      email:user.email,
      is_admin: user.is_admin,
    }

  } catch (err) {
    console.error(err)
    return { message: "Server error" }
  }
})

app.listen({ port: 3000 }, () => {
  console.log("Server running on port 3000")
})







///GET
app.get("/users", async (req, res) => {
  let { page = 1, count = 10, user_id } = req.query

  page = parseInt(page) || 1
  count = parseInt(count) || 10
  user_id = parseInt(user_id)

  try {
    const adminCheck = await pool.query(
      "select is_admin from users where id = $1",
      [user_id]
    )

    if (adminCheck.rows.length === 0) {
      return { message: "User topilmadi" }
    }

    if (!adminCheck.rows[0].is_admin) {
      return { message: "Faqat adminlarga ruxsat" }
    }

    const result = await pool.query(
      `select id, name, email, is_admin
       from users
       order by id
       offset ($1 - 1) * $2
       limit $2`,
      [page, count]
    )

    return result.rows

  } catch (err) {
    console.error(err)
    return { message: "Server error" }
  }
})


  

