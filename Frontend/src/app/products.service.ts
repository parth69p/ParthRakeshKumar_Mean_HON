import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
@Injectable({
  providedIn: 'root'
})
export class ProductsService {

  constructor(private http:HttpClient){}
  getUrl = 'http://localhost:7000/getallproducts';
  postUrl = 'http://localhost:7000/addproduct';


  getAllProducts(){
   return this.http.get(this.getUrl);
  }

  addProduct(product:any){
    return this.http.post(this.postUrl,product);
  }

}
