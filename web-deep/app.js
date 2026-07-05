const express = require('express');
const mongoose = require('mongoose');
const session = require('express-session');
const MongoStore = require('connect-mongo');
const passport = require('passport');
const path = require('path');
const expressLayouts = require('express-ejs-layouts'); // Only require once

// Models
const User = require('./models/User');

// Routes
const authRoutes = require('./routes/auth');
const productRoutes = require('./routes/product');
const cartRoutes = require('./routes/cart');
const orderRoutes = require('./routes/order');
const adminRoutes = require('./routes/admin');

const app = express();
const MONGO_URI = 'mongodb://localhost:27017/beautyEcommerce';

mongoose.connect(MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(console.error);

app.set('view engine', 'ejs');
app.use(expressLayouts); // Use layouts before routes
app.set('layout', 'layout'); // Set default layout

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));

// Session + Passport setup
app.use(session({
  secret: 'your-secret',
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({ mongoUrl: MONGO_URI })
}));
app.use(passport.initialize());
app.use(passport.session());

passport.use(User.createStrategy());
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

// Make user available in templates
app.use((req, res, next) => {
  res.locals.user = req.user;
  next();
});

// Load Routes
app.use('/', authRoutes);
app.use('/', productRoutes);
app.use('/cart', cartRoutes);
app.use('/', orderRoutes);
app.use('/admin', adminRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server started on port ${PORT}`));