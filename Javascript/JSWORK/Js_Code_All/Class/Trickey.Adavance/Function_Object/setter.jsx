let data = {
  set setter(value) {
    if (value > 18) {
      console.log('Age too high');
      return;
    }

    this.age = value;
  }
};

data.setter = 20;