# Deployment Guide

This guide covers various deployment options for the Nepal Renewable Energy Planner.

## Prerequisites

1. **Google Maps API Key**: Required for map functionality
   - Go to [Google Cloud Console](https://console.cloud.google.com/)
   - Enable Maps JavaScript API and Places API
   - Create an API key and restrict it to your domain

2. **Node.js**: Version 14 or higher

## Local Development

```bash
# Clone the repository
git clone https://github.com/yourusername/nepal-renewable-energy-planner.git
cd nepal-renewable-energy-planner

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env and add your Google Maps API key

# Start development server
npm run dev
```

## Deployment Options

### 1. Heroku Deployment

#### Quick Deploy
[![Deploy to Heroku](https://www.herokucdn.com/deploy/button.svg)](https://heroku.com/deploy)

#### Manual Deployment
```bash
# Install Heroku CLI
# Login to Heroku
heroku login

# Create Heroku app
heroku create nepal-energy-planner

# Set environment variables
heroku config:set GOOGLE_MAPS_API_KEY=your_api_key_here

# Deploy
git push heroku main

# Open app
heroku open
```

### 2. Vercel Deployment

#### Quick Deploy
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/nepal-renewable-energy-planner)

#### Manual Deployment
```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy
vercel

# Set environment variables in Vercel dashboard
# Add GOOGLE_MAPS_API_KEY
```

### 3. Netlify Deployment

#### Quick Deploy
[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/yourusername/nepal-renewable-energy-planner)

#### Manual Deployment
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login to Netlify
netlify login

# Deploy
netlify deploy

# Production deployment
netlify deploy --prod

# Set environment variables in Netlify dashboard
```

### 4. Docker Deployment

#### Development
```bash
# Build and run with docker-compose
docker-compose up

# Or run specific service
docker-compose up app
```

#### Production
```bash
# Build image
docker build -t nepal-energy-planner .

# Run container
docker run -p 3000:3000 -e GOOGLE_MAPS_API_KEY=your_key nepal-energy-planner

# Or use docker-compose
docker-compose up app-prod
```

### 5. Traditional VPS/Server

#### Ubuntu/Debian Server
```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install PM2 for process management
sudo npm install -g pm2

# Clone and setup project
git clone https://github.com/yourusername/nepal-renewable-energy-planner.git
cd nepal-renewable-energy-planner
npm install

# Set up environment variables
cp .env.example .env
# Edit .env file

# Start with PM2
pm2 start server.js --name "nepal-energy-planner"
pm2 startup
pm2 save

# Set up Nginx reverse proxy (optional)
sudo apt install nginx
# Configure Nginx to proxy to localhost:3000
```

#### PM2 Ecosystem File
Create `ecosystem.config.js`:
```javascript
module.exports = {
  apps: [{
    name: 'nepal-energy-planner',
    script: 'server.js',
    instances: 'max',
    exec_mode: 'cluster',
    env: {
      NODE_ENV: 'development',
      PORT: 3000
    },
    env_production: {
      NODE_ENV: 'production',
      PORT: 3000
    }
  }]
};
```

Then deploy with:
```bash
pm2 start ecosystem.config.js --env production
```

## Environment Variables

Required environment variables:

| Variable | Description | Required |
|----------|-------------|----------|
| `GOOGLE_MAPS_API_KEY` | Google Maps API key | Yes |
| `PORT` | Server port (default: 3000) | No |
| `NODE_ENV` | Environment (development/production) | No |

## SSL/HTTPS Setup

### Let's Encrypt with Nginx
```bash
# Install Certbot
sudo apt install certbot python3-certbot-nginx

# Get SSL certificate
sudo certbot --nginx -d yourdomain.com

# Auto-renewal
sudo crontab -e
# Add: 0 12 * * * /usr/bin/certbot renew --quiet
```

## Performance Optimization

### Production Optimizations
1. **Enable Gzip compression**
2. **Set up CDN for static assets**
3. **Implement caching headers**
4. **Use PM2 cluster mode**
5. **Set up monitoring**

### Nginx Configuration Example
```nginx
server {
    listen 80;
    server_name yourdomain.com;
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name yourdomain.com;

    ssl_certificate /path/to/cert.pem;
    ssl_certificate_key /path/to/key.pem;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }

    # Static files caching
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    # Gzip compression
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;
}
```

## Monitoring and Logging

### PM2 Monitoring
```bash
# Monitor processes
pm2 monit

# View logs
pm2 logs

# Restart app
pm2 restart nepal-energy-planner
```

### Health Checks
The application includes a basic health check endpoint at `/health` (you may need to add this).

## Backup and Recovery

### Database Backup (if using database)
```bash
# Example for MongoDB
mongodump --db nepal_energy --out /backup/$(date +%Y%m%d)
```

### File Backup
```bash
# Backup application files
tar -czf backup-$(date +%Y%m%d).tar.gz /path/to/app
```

## Troubleshooting

### Common Issues

1. **Google Maps not loading**
   - Check API key is set correctly
   - Verify API restrictions
   - Ensure billing is enabled

2. **Port already in use**
   ```bash
   # Find process using port
   lsof -i :3000
   # Kill process
   kill -9 PID
   ```

3. **Permission errors**
   ```bash
   # Fix file permissions
   chmod -R 755 /path/to/app
   chown -R user:user /path/to/app
   ```

## Security Considerations

1. **Environment Variables**: Never commit `.env` files
2. **API Key Restrictions**: Restrict Google Maps API key to your domain
3. **HTTPS**: Always use HTTPS in production
4. **Headers**: Set security headers (included in Nginx config)
5. **Updates**: Keep dependencies updated

## Support

For deployment issues:
- Check the [Issues](https://github.com/yourusername/nepal-renewable-energy-planner/issues) page
- Create a new issue with deployment details
- Contact: support@nepalenergy.com