import { Carouse1 } from "./Carousel";
import { carouse2 } from "./Carousel2";

import img1 from "./images/img1.jpg"
import img2 from "./images/img2.jpg"
import img3 from "./images/img3.jpg"
import img4 from "./images/img4.jpg"

const imageUrls =[img1,img2,img3,img4];
const App=()=>{
  return (
    <div className ="fyc bg71 p3 mt2">
      <div>
        <carousel images ={imageUrls}/>
        </div>
        {/* <div className ="mt2">
          <Carousel2 iamges={imageUrls}/>
            </div>   */}

      </div>
  );
}
export default App;