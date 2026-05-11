// server.js
const http = require('http');
const home = require('./route/home');
const about = require('./route/about');
const contact = require('./route/contact');
const projects = require('./route/projects'); 
const products = require('./route/products');

const server = http.createServer((req, res) => {
    const url = req.url;
    const method = req.method;

    console.log(`Received ${method} request for ${url}`);

    // if (url === '/about' && method === 'GET') {
    //     res.writeHead(200, { 'Content-Type': 'text/html' });
    //     return res.end(`at CADT, we love node.js! `);
    // }
    // else if (url === '/contact' && method === 'GET') {
    //     res.writeHead(200, { 'Content-Type': 'text/html' });
    //     return res.end(`You can reach us vai emai `);
    // }
    // else if (url === '/products' && method === 'GET') {
    //     res.writeHead(200, { 'Content-Type': 'text/html' });
    //     return res.end(`Buy one get one! `);
    // }
    // else if (url === '/projects' && method === 'GET') {
    //     res.writeHead(200, { 'Content-Type': 'text/html' });
    //     return res.end(`Here are our awesome projects`);
    // }
    // // Implement more routes here
    // else {
    //     res.writeHead(404, { 'Content-Type': 'text/plain' });
    //     return res.end('404 Not Found');
    // }
    
    switch(`${method} ${url}`){
        case 'GET /' :
        return home(req, res);

        case 'GET /about' :
        return about(req, res);

        case 'GET /contact-us ':
        return contact(req, res);

        case 'GET /products':
        return products(req, res);

        case 'GET /projects':
        return projects(req, res);

        default:
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        return res.end('404 Not Found');
    }
});

server.listen(3000, () => {
    console.log('Server is running at http://localhost:3000');
});
