    import { Injectable } from "@nestjs/common";
    @Injectable()

    export class UserService{
        
        private users = [
            {
                name:"Ali",
                age:23
            },
            {
                name:"Alisher",
                age:10
            }
        ]
        async getAllUsers(){
            return this.users
        }
    }