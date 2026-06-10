class Rectangle{

  constructor(width, height){
    this.width = width;
    this.height = height;
  }

  set width(newWidth){
    if(newWidth > 0){
      this._width = newWidth;
    }else{
      console.error("Widht must be a positive number")
    }
  }

  set height(newheight){
    if(newheight > 0){
      this._height = newheight;
    }else{
      console.error("Height must be a positive number")
    }
  }

  get width(){
    return this._width;
  }

  get height(){
    return this._height;
  }

  get area(){
    return this._width * this._height;
  }
}

const rectangle = new Rectangle(3, 4);

rectangle.width = 5;
rectangle.height = 6;

console.log(rectangle.width);
console.log(rectangle.height);
console.log(rectangle.area);

class Person{
  constructor(fName, lName, age){
    this.fName = fName;
    this.lName = lName;
    this.age = age;
  }

  set fName(newfName){
    if(typeof newfName === "string" && newfName.length > 0){
      this._fName = newfName;
    }else{
      console.error('First name must be a non-empty string');
    }
  }

  set lName(newlName){
    if(typeof newlName === "string" && newlName.length > 0){
      this._lName = newlName;
    }else{
      console.error('Last name must be a non-empty string');
    }
  }

  set age(newAge){
    if(typeof newAge === "number" && newAge >= 0){
      this._age = newAge;
    }else{
      console.error("Age must be a non-negative number")
    }
  }

  get fName(){
    return this._fName;
  }

  get lName(){
    return this._lName;
  }

  get age(){
    return this._age;
  }

  get fullName(){
    return this.fName + " " + this.lName;
  }

}

const person = new Person("Tauhidul", "Islam", 23);

console.log(person.fName);
console.log(person.lName);
console.log(person.age);
console.log(person.fullName);