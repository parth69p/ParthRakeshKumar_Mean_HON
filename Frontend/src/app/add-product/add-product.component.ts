import { Component } from '@angular/core';
import { ProductsService } from '../products.service';

@Component({
  selector: 'app-add-product',
  templateUrl: './add-product.component.html',
  styleUrls: ['./add-product.component.css']
})
export class AddProductComponent {
constructor(private ps:ProductsService){}
response='';
  submit(form:any){
    const product = {
      ...form.value
    }

    this.ps.addProduct(product).subscribe((res:any)=>{
      this.response = res.message;
      console.log(res);
      
      setTimeout(() => {
        this.response='';
      },3000);
    })
  }
}
