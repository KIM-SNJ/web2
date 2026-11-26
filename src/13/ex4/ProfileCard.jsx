import Card from "./Card";
import React from "react";
import "./Card.css"
import paris from "./imgs/paris.jpg"
import rome from "./imgs/rome.jpg"
import barcelona from "./imgs/barcelona.webp"
import amsterdam from "./imgs/amsterdam.jpg"
import venice from "./imgs/venice.webp"
import florence from "./imgs/florence.jpg"
import hallstatt from "./imgs/hallstatt.jpg"

const cities = [
    { name: "파리",       img: paris,     desc: "에펠탑과 루브르 박물관, 센강변 카페 문화로 유명한 프랑스의 수도" },
    { name: "로마",       img: rome,      desc: "콜로세움과 바티칸 등 고대부터 이어진 유적이 살아 있는 이탈리아의 수도" },
    { name: "바르셀로나", img: barcelona, desc: "가우디의 건축물과 지중해 해변이 어우러진 스페인 카탈루냐의 중심 도시" },
    { name: "암스테르담", img: amsterdam, desc: "운하와 자전거, 반 고흐 미술관으로 유명한 네덜란드의 수도" },
    { name: "베네치아",   img: venice,    desc: "118개의 섬을 운하와 다리로 이은 물의 도시" },
    { name: "피렌체",     img: florence,  desc: "르네상스가 시작된 예술의 도시, 두오모와 우피치 미술관이 있는 곳" },
    { name: "할슈타트",   img: hallstatt, desc: "알프스 호숫가에 자리한 동화 같은 풍경의 오스트리아 마을, 유네스코 세계유산" }
];

function ProfileCard(props) {
    return (
        <div className="card-list">
            {cities.map((city) => (
                <Card key={city.name} title={city.name} image={city.img} backgroundColor="white">
                    <p>{city.desc}</p>
                </Card>
            ))}
        </div>
    )
}
export default ProfileCard;
