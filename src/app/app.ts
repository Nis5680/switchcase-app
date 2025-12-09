import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App { 
  color="red";
  handlecolor(val:string){
    this.color=val;
  }

  chnageColor(event:Event){
    this.color=(event.target as HTMLInputElement).value;
  }
}
