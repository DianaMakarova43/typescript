// ------------------------ объекты ----------------------------------------------------------------------
function getFullName(userEntity: { firstname: string, surname: string }): string {
    return `${userEntity.firstname} ${userEntity.surname}`
}

const user = {
    firstname: 'qwe',
    surname: 'qweqwe',
    city: 'asd'
}

console.log(getFullName(user))



// ------------------------ массивы ----------------------------------------------------------------------
const skills: string[] = ['dev', 'devOps']

for (const skill of skills) {
    console.log(skill.toLowerCase());
}



// ------------------------ tuples(кортежи) ----------------------------------------------------------------------
const skill: [number, string] = [1, 'dev'];
// skill[0] = 2 - верно
const [id, skillName] = skill;

//спред оператор
const arr: [number, string, ...boolean[]] = [1, 'dev', true, true, false]



// ------------------------ readonly ----------------------------------------------------------------------
const skillTwo: readonly [number, string] = [1, 'dev'];

// skillTwo[0] = 2 - ошибка



// ------------------------ enums ----------------------------------------------------------------------
enum StatusCode {
    SUCCESS,
    IN_PROCESS,
    FAILED
}

const res = {
    message: 'платеж успешен',
    statusCode: StatusCode.SUCCESS
}
// statusCode
// 1 - успех
// 2 - в процессе
// 3 - отклонен

if (res.statusCode === StatusCode.SUCCESS) {

}

//task
enum QuestionStatus {
    Published = 'published',
    Draft = 'draft',
    Deleted = 'deleted'
}

async function getFaqs(req: {
    topicId: number;
    status?: QuestionStatus;
}): Promise<{
    question: string;
    answer: string;
    tags: string[];
    likes: number;
    status: QuestionStatus
}[]> {
    const res = await fetch('/faqs', {
        method: 'POST',
        body: JSON.stringify(req)
    });
    const data = await res.json();
    return data;
}



// ------------------------ union ----------------------------------------------------------------------
function logId(id: string | number | boolean) {
    console.log(id)
}

logId(1)
logId('asd')
logId(true)

//сужение типов union
function logId2(id: string | number | boolean) {
    if (typeof id === 'string') {
        console.log(id);
    } else if (typeof id === 'number') {
        console.log(id);
    } else {
        console.log(id);
    }
}


function logError(err: string | string[]) {
    if (Array.isArray(err)) {
        console.log(err)
    } else {
        console.log(err)
    }
}

function logObject(obj: { a: number } | { b: number }) {
    if ('a' in obj) {
        console.log(obj.a)
    } else {
        console.log(obj.b)
    }
}

function logMultipleIds(a: string | number, b: string | boolean) {
    if (a === b) {
        console.log(a)
    } else {
        console.log(b, a)
    }
}



// ------------------------ literal types ----------------------------------------------------------------------
function fetchAuth(url: string, method: 'post' | 'get') {

}

fetchAuth('s', 'post')
// fetchAuth('s', 'q') //error

let method = 'post'
fetchAuth('s', method as 'post')



// ------------------------ type aliases ----------------------------------------------------------------------
type User = {
    name: string,
    age: number,
    skills: string[]
}

type Role = {
    id: number
}

type UserRole = User & Role

let userTwo: UserRole = {
    name: 'asd',
    age: 33,
    skills: ['1', '2'],
    id: 1
}



// ------------------------ interfaces ----------------------------------------------------------------------
interface User2 {
    name: string,
    age: number,
    skills: string[],

    log: (id: number) => string
}

interface UserWithRole extends User2 {
    roleId: number
}

let user2: UserWithRole = {
    name: 'asd',
    age: 33,
    skills: ['1', '2'],
    roleId: 1,

    log(id) {
        return '';
    }
}



// ------------------------ types or interfaces ----------------------------------------------------------------------
// Объекты / классы → interface
interface User4 {
    id: number;
    name: string;
    isAdmin?: boolean; // необязательное поле
}

function printUser(user: User4) {
    console.log(user.name);
}

interface Admin2 extends User4 {
    permissions: string[];
}
// Сложные типы / union / tuple → type
type ID = string | number;

type User3 = {
    id: ID;
    name: string;
};

type Admin = User3 & {
    permissions: string[];
};



// ------------------------ optional ----------------------------------------------------------------------
interface User5 {
    login: string;
    password?: string;
}
const user5: User5 = {
    login: '123'
}

function multiply( first: number, second?: number): number {
    if (!second) {
        return first * first
    }
    return first * second
}