import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-testbutton',
  imports: [CommonModule],
  templateUrl: './testbutton.component.html',
  styleUrl: './testbutton.component.css',
})
export class TestbuttonComponent {

  fruits = [
    { name: 'Apple', color: 'Red' },
    { name: 'Banana', color: 'Yellow' },
    { name: 'Orange', color: 'Orange' },
    { name: 'Grapes', color: 'Purple' },
    { name: 'Kiwi', color: 'Green' }
  ]


  doShowMessage(){
    console.log("Hello-World");
  }


}
