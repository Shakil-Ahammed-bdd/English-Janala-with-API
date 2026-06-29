
const createElements = (arr) => {
    const htmlElements = arr.map((el) => `<span class="btn">${el}</span>`);
    console.log(htmlElements);
    console.log(htmlElements.join(" "));
}


const Synonym = ["hello", 'gelo', 'khelo'];
createElements(Synonym);