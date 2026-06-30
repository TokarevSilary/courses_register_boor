import { expect } from "@jest/globals";
import {Validator} from "../app";

test("regex phone with 8", ()=>{
    const phone = "8 (927) 000-00-00";
    const result = new Validator().validatePhone(phone);
    expect(result).toBe("+79270000000");
})

test("regex russian phone", ()=>{
    const phone = "+7 960 000 00 00";
    const result = new Validator().validatePhone(phone);
    expect(result).toBe("+79600000000");
})

test("regex foreign", ()=>{
    const phone = "+86 000 000 0000";
    const result = new Validator().validatePhone(phone);
    expect(result).toBe("+860000000000");
})

test("mistake in phone number", ()=>{
    const nickname = "+86e 000 000 0000";
    const result = new Validator().validatePhone(nickname);
    expect(result).toBe(null);
})
