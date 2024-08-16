import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FileService } from '../../../../services/common/models/file.service';
import { ProductService } from '../../../../services/common/models/product.service';
import { BaseUrl } from '../../../../contracts/base-url';
import { List_Product } from '../../../../contracts/list-product';
import { BaseComponent, SpinnerType } from '../../../../base/base.component';
import { NgxSpinnerService } from 'ngx-spinner';
import { BasketService } from '../../../../services/common/basket.service';
import { Add_Basket_Item } from '../../../../contracts/Basket/add-basket-item';
import { CustomToastrService, ToastrMessageType, ToastrPosition } from '../../../../services/ui/custom-toastr.service';

@Component({
  selector: 'app-list',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.scss']
})
export class ListComponent extends BaseComponent implements OnInit {

  constructor(private productService: ProductService, 
    private activatedRoute: ActivatedRoute, 
    private fileService: FileService,
    private basketService: BasketService,
    spinner: NgxSpinnerService,
  private toasterService : CustomToastrService) {
    super(spinner)
   }

  currentPageNo: number;
  totalProductCount: number;
  totalPageCount: number;
  pageSize: number = 12;
  pageList: number[] = [];
  baseUrl: BaseUrl;

  products: List_Product[];
  async ngOnInit() {

    this.baseUrl = await this.fileService.getBaseStorageUrl();

    this.activatedRoute.params.subscribe(async params => {
      this.currentPageNo = parseInt(params["pageNo"] ?? 1);

      const data: { totalProductCount: number, products: List_Product[] } = await this.productService.read(this.currentPageNo - 1, this.pageSize,
        () => {
        },
        errorMessage => {
        });

        this.products = data.products;

        this.products = this.products.map<List_Product>(p => {
          const listProduct: List_Product = {
            id: p.id,
            createdDate: p.createdDate,
            imagePath: p.productImageFiles.length ? p.productImageFiles.find(p => p.showCase)?.path : "",
            name: p.name,
            price: p.price,
            stock: p.stock,
            updatedDate: p.updatedDate,
            productImageFiles: p.productImageFiles
          };
          return listProduct;
        });

      this.totalProductCount = data.totalProductCount;
      this.totalPageCount = Math.ceil(this.totalProductCount / this.pageSize);

      this.pageList = [];

      if (this.currentPageNo - 3 <= 0)
        for (let i = 1; i <= 7; i++)
          this.pageList.push(i);

      else if (this.currentPageNo + 3 >= this.totalPageCount)
        for (let i = this.totalPageCount - 6; i <= this.totalPageCount; i++)
          this.pageList.push(i);

      else
        for (let i = this.currentPageNo - 3; i <= this.currentPageNo + 3; i++)
          this.pageList.push(i);
    });
  }

  async addToBasket(product: List_Product){   
    this.showSpinner(SpinnerType.BallAtom);
    let _basketItem: Add_Basket_Item = new Add_Basket_Item();
    _basketItem.ProductId = product.id;
    _basketItem.Quantity = 1;
  await this.basketService.addBasketItem(_basketItem)
  this.hideSpinner(SpinnerType.BallAtom);
  this.toasterService.message("Ürün Sepete Eklendi", "Sepete Eklendi",{
messageType: ToastrMessageType.Success,
position: ToastrPosition.TopRight
  })
  }
}