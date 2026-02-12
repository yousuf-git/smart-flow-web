#!/usr/bin/env node

/**
 * Development script that runs Next.js dev server and exposes it via ngrok HTTPS tunnel
 * Usage: npm run dev:ngrok
 */

const { spawn } = require('child_process');
const process = require('process');

const PORT = process.env.PORT || 3000;

async function main() {
  try {
    console.log('🚀 Starting Next.js dev server on port', PORT);
    
    // Start Next.js dev server
    const nextProcess = spawn('npm', ['run', 'dev'], {
      stdio: 'inherit',
      shell: true,
    });

    // Wait for server to start
    await new Promise(resolve => setTimeout(resolve, 4000));

    console.log('\n🔗 Connecting ngrok tunnel...');
    
    // Start ngrok using CLI
    const ngrokProcess = spawn('npx', ['ngrok', 'http', PORT.toString()], {
      stdio: 'inherit',
      shell: true,
    });

    console.log('✅ ngrok tunnel started');
    console.log('📊 ngrok inspection: http://localhost:4040');
    console.log('\n💡 Your public HTTPS URL will be displayed above');
    console.log('Press Ctrl+C to stop\n');

    // Handle shutdown
    const cleanup = () => {
      console.log('\n\n🛑 Shutting down...');
      ngrokProcess.kill();
      nextProcess.kill();
      process.exit(0);
    };

    process.on('SIGINT', cleanup);
    process.on('SIGTERM', cleanup);

    // Handle process exits
    nextProcess.on('exit', () => {
      ngrokProcess.kill();
      process.exit(0);
    });

  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

main();
