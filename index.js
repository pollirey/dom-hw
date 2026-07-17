(function initToggleAccordion() {
const accordion = document.getElementById('accordion-toggle');
const items = accordion.querySelectorAll(".accordion-item");

items.forEach(item => {
    const header = item.querySelector(".accordion-header");
    const content = item.querySelector(".accordion-content");
    header.addEventListener("click" , function() {
        item.classList.toggle("active");
        if(item.classList.contains("active")){
            content.style.maxHeight = content.scrollHeight + "px"}
            else{
                content.style.maxHeight = "0";
            }
            
    })
}
)
}
)();

(function initTypeTwo(){
    const accordion = document.getElementById('accordion-type2');
    const items = accordion.querySelectorAll(".accordion-item");

    items.forEach(item => {
        const header = item.querySelector(".accordion-header");
        const content = item.querySelector(".accordion-content");
        header.addEventListener("click" , function() {
            const isActive = item.classList.contains("active");
            items.forEach(otherItem => {
                otherItem.classList.remove("active");
                const otherContent = otherItem.querySelector(".accordion-content");
                otherContent.style.maxHeight = "0";
            })

            if(!isActive) {
                item.classList.add("active");
                content.style.maxHeight = content.scrollHeight + "px"
            }
        })
    })
})();