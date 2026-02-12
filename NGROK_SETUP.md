# ngrok Setup Guide

## What is ngrok?

ngrok exposes your local development server to the internet via a secure HTTPS tunnel. This is useful for:
- Testing on mobile devices
- Testing QR code scanning from external devices
- Webhook testing
- Sharing your local dev environment with team members

## Quick Start

### 1. Install ngrok account (Optional but Recommended)

1. Go to https://ngrok.com and create a free account
2. Get your authtoken from the dashboard
3. Run: `npx ngrok config add-authtoken YOUR_TOKEN_HERE`

This step is optional for basic usage but allows for:
- Custom subdomains
- Higher bandwidth limits
- Longer session durations

### 2. Run with ngrok

```bash
npm run dev:ngrok
```

You'll see output like:
```
🚀 Starting Next.js dev server on port 3000
🔗 Connecting ngrok tunnel...
✅ ngrok tunnel established!
📱 Public HTTPS URL: https://xxxx-xx-xxx-xx.ngrok-free.app
🖥️  Local URL:     http://localhost:3000
```

### 3. Use the Public URL

- Copy the public HTTPS URL (e.g., `https://xxxx-xx-xxx-xx.ngrok-free.app`)
- Test from mobile devices, other machines, or share with team members
- All traffic is encrypted via HTTPS

## Configuration

Edit `scripts/ngrok-dev.js` to customize:

### Change ngrok region
```javascript
region: 'us', // us, eu, ap, au, sa, jp, in
```

### Custom port
```bash
PORT=3001 npm run dev:ngrok
```

## Troubleshooting

### Error: "ngrok process exited unexpectedly"
- Ensure port 3000 isn't already in use: `lsof -i :3000`
- Try a different port: `PORT=3001 npm run dev:ngrok`

### Error: "Too many connections"
- Create a free ngrok account and authenticate (see Quick Start step 1)
- Use a custom region closer to your location

### Connection fails from mobile
- Make sure your mobile device isn't on a different network
- Check firewall settings
- Try disabling VPN temporarily

## Advanced: Custom Domain (Paid)

With a paid ngrok plan, you can use a custom domain:

```javascript
const url = await ngrok.connect({
  proto: 'http',
  addr: PORT,
  subdomain: 'myapp', // Requires authtoken + paid plan
});
```

## Stopping ngrok

Press `Ctrl+C` to cleanly shut down both ngrok and the dev server.

## Additional Resources

- [ngrok Documentation](https://ngrok.com/docs)
- [ngrok npm Package](https://www.npmjs.com/package/ngrok)
