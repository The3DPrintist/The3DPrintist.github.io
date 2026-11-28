//general blog stuff

async function getBlogList(relative=""){
    try {
        const response = await fetch(relative+"posts.json");
        
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        
        const data = await response.json();

        console.log("received " + data.posts.length + " blog posts");

        return data.posts;
    } catch (error) {
        console.error("Failed to fetch JSON:", error);
    }
}

function randFloat(min,max){
    return Math.random() * (max - min) + min;
}

function createPostCard(post){


    let container = document.createElement("div");
    container.className = "flexsection";
    container.style.cssText = "flex: 1; text-align: left; display: flex; flex-direction: column;";
    container.style.overflow = "clip"

    if(post == null){
        //make coming soon card instead

        container.style.alignItems = "center"

        let descRibbonElement = document.createElement("div");
        descRibbonElement.style.marginTop = "auto";
        descRibbonElement.style.marginBottom = "auto";
        descRibbonElement.style.width = "200%"
        descRibbonElement.style.backgroundColor = "#0000007a";
        descRibbonElement.style.rotate = "-13deg";
        descRibbonElement.style.padding = "10px";

        let descElement = document.createElement("p");
        descElement.textContent = "coming soon";
        descElement.style.margin = "auto";

        descRibbonElement.append(descElement);

        container.append(
            descRibbonElement
        );
        container.style.textAlign = "center"

        return container;
    }

    let headingElement = document.createElement("h2");
    headingElement.textContent = post.title;
    headingElement.className = "hl";

    let dateElement = document.createElement("p");
    dateElement.textContent = post.date;

    let descElement = document.createElement("p");
    descElement.textContent = post.desc;

    let imageElement =  document.createElement("img");
    if(post.img){
        imageElement.src = "/blog/assets/"+post.img;
        imageElement.style.marginBottom = "1rem";
        imageElement.style.width = "100%";
        imageElement.className = "imgshadow";
    }

    let buttonElement = document.createElement("a");
    buttonElement.href = "/blog/?post="+post.id;
    buttonElement.className = "butn";
    buttonElement.textContent = "read";
    buttonElement.setAttribute("role", "button");
    buttonElement.style.cssText = "width: 100%; display: block; box-sizing: border-box; margin: 0; margin-top: auto";

    //use external link instead (no post)
    if(post.link){
        buttonElement.href = post.link;
        buttonElement.textContent = "check it out!";
    }

    container.append(
        headingElement,
        dateElement,
        descElement,
        imageElement,
        buttonElement
    );
    return container;


}