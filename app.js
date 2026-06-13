var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');

require("dotenv").config();

const connectDB = require("./database/db");
connectDB()

const equipmentRoutes = require("./routes/equipment");
const borrowerRoutes = require("./routes/borrower");
const transactionRoutes = require("./routes/transaction");
const authRoutes = require("./routes/auth");
const dashboardRoutes = require("./routes/dashboard");


const cors = require("cors");

var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');

var app = express();

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use(cors());

app.use('/', indexRouter);

app.use("/equipment", equipmentRoutes);

app.use("/borrower", borrowerRoutes);

app.use("/transaction", transactionRoutes);

app.use("/auth", authRoutes);

app.use("/dashboard", dashboardRoutes);

app.use('/users', usersRouter);

// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;
