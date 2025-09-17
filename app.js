const user = {
    name: 'Egor',
    addres: {
        name:'Nikita',
        sayHi(){
            console.log(this.name);
            
        }
    }
}

user.addres.sayHi()