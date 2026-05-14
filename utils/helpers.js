const hbs = exphbs.create({
  helpers: {
    format_date: (date) => {
      return date.toLocaleDateString();
    }
  }
});