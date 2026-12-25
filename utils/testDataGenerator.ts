import { faker} from '@faker-js/faker'

export  function randomEmail() {
    return `${faker.internet.username()}@gmail.com`
}
export  function randomPass(){
    return `${faker.internet.password()}`
}