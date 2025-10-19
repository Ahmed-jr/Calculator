import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {

  inputValue = 0;
  private op = '';
  private result = 0;

  getNumber (data : any){
    if( this.op == "+" ){
      this.result = this.inputValue + Number(data);
    }
    if( this.op == "-" ){
      this.result = this.inputValue - Number(data);
    }
    if( this.op == "*" ){
      this.result = this.inputValue * Number(data);
    }
    if( this.op == "/" ){
      this.result = this.inputValue / Number(data);
    }
    if( this.op == "." ){
      this.inputValue = parseFloat(this.inputValue + '.' + data );
    }else {
      this.inputValue = Number(data);
    }

  }

  getOp (data : any){
    this.op = data;
  }

  reset(){
    this.inputValue = 0;
  }

  calc(){
    this.inputValue = this.result;
  }

}
