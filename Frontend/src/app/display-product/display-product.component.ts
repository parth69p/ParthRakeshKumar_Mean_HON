import { Component } from '@angular/core';
import { ProductsService } from '../products.service';

@Component({
  selector: 'app-display-product',
  templateUrl: './display-product.component.html',
  styleUrls: ['./display-product.component.css']
})
export class DisplayProductComponent {
products:any[]=[];

constructor(private ps : ProductsService){
}

ngOnInit(){
  this.getProducts();
}

getProducts(){

this.ps.getAllProducts().subscribe((res:any)=>{
  console.log(res);
  
  this.products = res
})
}

}
