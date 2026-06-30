export class Validator{
    validatePhone(phone){
        if(/^(\+\d*)\s?.?(\d{3}).?\s?(\d{3}).?(\d*).?(\d*)/.test(phone)){
            return phone.replace(/^(\+\d*)\s?.?(\d{3}).?\s?(\d{3}).?(\d*).?(\d*)/, "/$1$2$3$4$5/");
        }
        if(/^(8\d*)\s?.?(\d{3}).?\s?(\d{3}).?(\d*).?(\d*)/.test(phone)){
            return phone.replace(/^(8\d*)\s?.?(\d{3}).?\s?(\d{3}).?(\d*).?(\d*)/, "/+7$2$3$4$5/");
        }
        return null;
    }
}

const me = new Validator();
console.log(me.validatePhone("8 960 000 00 00"));