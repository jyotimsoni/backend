require('dotenv').config()

const express = require('express')

const app = express()
const port = 4000

const githubData = {
  "login": "jyotimsoni",
  "id": 129213225,
  "node_id": "U_kgDOB7OjKQ",
  "avatar_url": "https://avatars.githubusercontent.com/u/129213225?v=4",
  "gravatar_id": "",
  "url": "https://api.github.com/users/jyotimsoni",
  "html_url": "https://github.com/jyotimsoni",
  "followers_url": "https://api.github.com/users/jyotimsoni/followers",
  "following_url": "https://api.github.com/users/jyotimsoni/following{/other_user}",
  "gists_url": "https://api.github.com/users/jyotimsoni/gists{/gist_id}",
  "starred_url": "https://api.github.com/users/jyotimsoni/starred{/owner}{/repo}",
  "subscriptions_url": "https://api.github.com/users/jyotimsoni/subscriptions",
  "organizations_url": "https://api.github.com/users/jyotimsoni/orgs",
  "repos_url": "https://api.github.com/users/jyotimsoni/repos",
  "events_url": "https://api.github.com/users/jyotimsoni/events{/privacy}",
  "received_events_url": "https://api.github.com/users/jyotimsoni/received_events",
  "type": "User",
  "user_view_type": "public",
  "site_admin": false,
  "name": "Jyoti Soni",
  "company": null,
  "blog": "",
  "location": null,
  "email": null,
  "hireable": null,
  "bio": null,
  "twitter_username": null,
  "public_repos": 13,
  "public_gists": 0,
  "followers": 7,
  "following": 0,
  "created_at": "2023-03-28T17:44:23Z",
  "updated_at": "2025-10-10T11:01:51Z"
}

app.get('/github', (req,res)=>{
    res.json(githubData)
})

app.get('/', (req,res) => {
    res.send('Hello World!')
})

app.get('/twitter',(req,res)=>{
    res.send('hiteshdotcom')
})

app.get('/login',(req,res)=>{
    res.send('<h1>please login at chai aur code</h1>')
})
app.get('/youtube',(req,res)=>{ 
    res.send("<h2>Chai aur Code</h2>")
})

app.listen(process.env.PORT,() =>{
    console.log(`Example app listening on port ${port}`)
})