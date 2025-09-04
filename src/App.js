import logo from './logo.svg';
import './App.css';
import DdtJsxExpression from './components/DdtJsxExpression';
import DdtFuncComp from './components/DdtFuncComp';
import DdtClassComp from './components/DdtClassComp';

function App() {
  return (
     <div className="container border">
        <h1>Làm việc với các thành phần cơ bản trong ReactJs</h1>
        <hr/>
        <DdtJsxExpression/>

        <DdtFuncComp/>
        <DdtFuncComp name="Đăng Tâm" age="21"></DdtFuncComp>

        <DdtClassComp></DdtClassComp>
        <DdtClassComp fullName="Đào Đình Huy" company="FitNTU" />
        <DdtClassComp fullName="Nông Văn Bách" company="K22CNTx" />
    </div>
  );
}

export default App;
