import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));

// Home page - list of libraries. The list itself will be rendered client-side by fetching KML
app.get('/', (req, res) => {
  res.render('index', { title: 'Libraries' });
});

// Detail page - will also fetch KML client-side and render the specific branch
app.get('/library/:id', (req, res) => {
  res.render('library', { title: 'Library Detail', id: req.params.id });
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});


