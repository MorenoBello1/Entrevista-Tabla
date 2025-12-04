class usuario{
    id:number;
    name:string;
    username: string;
    email: string;
    phone: string
    website: string;
    address:direccion
    company:any
    constructor(){
        this.id=0
        this.name=""
        this.username=""
        this.email=""
        this.phone=""
        this.website=""
        this.address = new direccion()
        this.company=null

    }
}

class direccion{
    street: string;
    suite: string;
    city: string;
    zipcode: string;
    geo: any
    constructor(){
        this.street=""
        this.suite=""
        this.city =""
        this.zipcode =""
        this.geo = null
    }
}
