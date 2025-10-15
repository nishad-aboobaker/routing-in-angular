import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-productpage',
  templateUrl: './productpage.component.html',
  styleUrls: ['./productpage.component.css']
})
export class ProductpageComponent {

  products:any

constructor(private http:HttpClient){}

ngOnInit(){
  this.http.get("https://dummyjson.com/products").subscribe((data:any)=>{
    this.products =data.products
    console.log(this.products);
  })
}
}
