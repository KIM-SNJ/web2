import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import reportWebVitals from './reportWebVitals';
// import App from './App';
// import TodoListApp from "./01/TodoListApp";
// import Library from "./03/Library";
// import './03/Book.css'
// import Clock from "./04/ConfirmDialog/Clock";
// import "./04/ConfirmDialog/Clock.css"
// import ConfirmDialog from "./04/ConfirmDialog"
// import ConfirmDialogList from "./04/ConfirmDialogList"
// import WelcomeList from "./05/exam01/WelcomeList"
// import BookList from "./05/exam02/BookList";
// import UserInfoList from "./05/exam03/UserInfoList"
// import NotificationList from "./06/test/NotificationList";
// import Counter from "./07/01/Counter"
// import TextInputWithFocusButton from "./07/01/TextInputWithFocusButton";
// import Accommodate from "./07/02/Accommodate";
// import Toggle from "./08/Toggle";
// import MyButton from "./08/MyButton";
// import Toggle2 from "./08/Toggle2";
// import MyButton2 from "./08/MyButton2";
// import ConfirmButton from "./08/ConfirmButton";
// import ConfirmButton2 from "./08/ConfirmButton2";
// import MessageApp from "./08/MessageApp";
// import MessageSender from "./08/MessageSender";
// import Greeting from "./09/ex1/Greeting";
// import LogInControl from "./09/ex2/LogInControl";
// import LogInControl2 from "./09/ex3/LogInControl2";
// import MainPage from "./09/ex4/MainPage";
// import LandingPage from "./09/finalEX/LandingPage";
// import MapTest from "./10/MapTest";
// import AttendanceBook from "./10/AttendanceBook";
// import AttendanceCardBook from "./10/AttendanceCardBook";
// import NameForm from "./11/NameForm";
// import FruitSelect from "./11/FruitSelect";
// import Reservation from "./11/Reservation";
// import ProfileCard from "./12/ProfileCard";
// import DarkOrLight from "./14/ex1/DarkOrLight";
import RainWorldApp from "./rainworld/RainWorldApp";

const root = ReactDOM.createRoot(document.getElementById('root'));

setInterval(() => {
        root.render(
            <React.StrictMode>
                <RainWorldApp/>
            </React.StrictMode>
        );
    }, 1000
)


// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
