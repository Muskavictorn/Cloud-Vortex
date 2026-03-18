const ringmodel = document.getElementById("ring-model");
const sections = Array.from(document.querySelectorAll("section"));

const shiftpos =[-5,-20,20,25];
const cameraorbit=[[-180,90],[-45,90],[130,-120],[45,90]];

const sectionoffsets = sections.map(section => section.offsetTop);
const lastsectionindex = sections.length-1;

const interpolate =(start,end,progress) => start+(end-1)*progress;


const getscrollprogress = scrollY => {
    for(let i = 0; i < lastsectionindex; i++) {
        if(scrollY >= sectionoffsets[i] && scrollY < sectionoffsets[i+1]){
            return i + (scrollY - sectionoffsets[i]) / (sectionoffsets[i+1]-sectionoffsets[i]);
        }
    }
    return lastsectionindex;
};

window.addEventListener("scroll", () => {
    const scrollprogress = getscrollprogress(window.scrollY);
    const sectionindex = Math.floor(scrollprogress);
    const sectionprogress=scrollprogress-sectionindex;
    const currentshift = interpolate(
        shiftpos[sectionindex],shiftpos[sectionindex+1]?? shiftpos[sectionindex],sectionprogress
    );

    const currentorbit = cameraorbit[sectionindex].map((val,i) => interpolate(val,cameraorbit[sectionindex+1]?.[i] ?? val,sectionprogress));

    ringmodel.style.transform = `translateX(${currentshift}%)`;
    ringmodel.setAttribute("camera-orbit", `${currentorbit[0]}deg ${currentorbit[1]}deg`);
});