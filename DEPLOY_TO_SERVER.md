# 🚀 Deploy to Server: 5.199.136.2

## Step 1: Transfer Files to Server

### Option A: Using SCP (from Windows)
```bash
# Open PowerShell and run:
scp -r D:\house_md\meeting\ars-backend root@5.199.136.2:/root/
```

### Option B: Using WinSCP or FileZilla
1. Connect to: 5.199.136.2
2. Upload entire `ars-backend` folder to `/root/`

---

## Step 2: SSH into Server

```bash
ssh root@5.199.136.2
```

---

## Step 3: Install Node.js (if not installed)

```bash
# Check if Node.js is installed
node --version

# If not installed, run:
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs

# Verify
node --version
npm --version
```

---

## Step 4: Setup Application

```bash
# Navigate to folder
cd /root/ars-backend

# Install dependencies
npm install

# Test run (to check if it works)
node server.js
```

You should see:
```
🚀 ARS Backend running
   Environment: production
   Port: 3001
   Base URL: http://5.199.136.2:3001
   Submissions folder: /root/ars-backend/submissions

📊 Admin Dashboard: http://5.199.136.2:3001
📝 Client Form: http://5.199.136.2:3001/form

💡 Send the form URL to your clients!
```

Press `Ctrl+C` to stop.

---

## Step 5: Install PM2 (Keep Server Running)

```bash
# Install PM2 globally
sudo npm install -g pm2

# Start application with PM2
pm2 start server.js --name ars-backend

# Setup auto-restart on server reboot
pm2 startup
pm2 save

# Check status
pm2 status
pm2 logs ars-backend
```

---

## Step 6: Configure Firewall

```bash
# Allow port 3001
sudo ufw allow 3001

# Check firewall status
sudo ufw status
```

---

## Step 7: Test from Your Computer

Open in browser:
- **Admin Dashboard**: http://5.199.136.2:3001
- **Client Form**: http://5.199.136.2:3001/form

Fill the form and submit to test!

---

## 🎯 Your Production URLs

### For You (Admin):
```
http://5.199.136.2:3001
```

### For Your Clients:
```
http://5.199.136.2:3001/form
```

---

## 📧 Email Template for Clients

```
Bonjour,

Merci de bien vouloir remplir le formulaire de validation ARS en cliquant sur le lien ci-dessous :

🔗 http://5.199.136.2:3001/form

Ce formulaire nous permettra de recueillir les informations nécessaires pour le développement de votre application.

Cordialement,
L'équipe ARS
```

---

## 🔧 Useful PM2 Commands

```bash
# View logs
pm2 logs ars-backend

# Restart application
pm2 restart ars-backend

# Stop application
pm2 stop ars-backend

# View status
pm2 status

# Monitor
pm2 monit
```

---

## 📁 Where Data is Stored on Server

```
/root/ars-backend/submissions/
```

Each submission creates a folder with:
- `answers.json` - All form responses
- `compta_file/` - Uploaded accounting files
- `docs_file/` - Document templates
- etc.

---

## 🔄 To Update Application Later

```bash
# SSH into server
ssh root@5.199.136.2

# Navigate to folder
cd /root/ars-backend

# Pull new changes or upload new files
# Then restart
pm2 restart ars-backend
```

---

## 🆘 Troubleshooting

### Can't access from browser
```bash
# Check if server is running
pm2 status

# Check if port is open
sudo ufw status
sudo netstat -tulpn | grep 3001
```

### Server not starting
```bash
# Check logs
pm2 logs ars-backend

# Check if port is in use
sudo lsof -i :3001
```

### Need to change port
```bash
# Edit .env file
nano /root/ars-backend/.env
# Change PORT=3001 to another port
# Restart
pm2 restart ars-backend
```

---

## ✅ Deployment Checklist

- [ ] Files transferred to server
- [ ] Node.js installed
- [ ] Dependencies installed (`npm install`)
- [ ] `.env` file has correct BASE_URL
- [ ] PM2 installed and running
- [ ] Firewall allows port 3001
- [ ] Can access http://5.199.136.2:3001 from browser
- [ ] Can access http://5.199.136.2:3001/form from browser
- [ ] Test form submission works
- [ ] PM2 auto-restart configured (`pm2 startup` + `pm2 save`)

---

## 🎉 You're Live!

Once all steps are complete:
- Share form URL with clients: **http://5.199.136.2:3001/form**
- Monitor submissions at: **http://5.199.136.2:3001**
- All data saved in: `/root/ars-backend/submissions/`
