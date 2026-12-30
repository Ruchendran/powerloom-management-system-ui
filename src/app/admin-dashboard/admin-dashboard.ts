




import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import {
  Router,
  RouterLink,
  RouterLinkActive
} from '@angular/router';
import { forkJoin } from 'rxjs';
import { GenericData } from '../services/generic-data';
import { GenericApi } from '../services/generic-api';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink,
    RouterLinkActive,
    ReactiveFormsModule
  ],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.scss',
})
export class AdminDashboard implements OnInit {

  // ADMIN DETAILS
  adminPhoto :any ="assets/admin.png";
  handloomName : any = 'Sri Lakshmi Handlooms';
  today = new Date();

  // BUSINESS STATISTICS
  totalWeavers = 0;
  totalDyers = 0;
  totalWarpers = 0;
  // totalClients = 32;
  totalLooms = 0;

  // ORDER STATISTICS
  totalOrders = 0;
  inProgressOrders = 45;
  completedOrders = 55;
  pendingOrders = 20;

  // MONTHLY PRODUCTION DATA
  productionData = [
    { month: 'Jan', value: 2800 },
    { month: 'Feb', value: 3200 },
    { month: 'Mar', value: 2500 },
    { month: 'Apr', value: 4000 },
    { month: 'May', value: 3500 },
    { month: 'Jun', value: 4500 },
    { month: 'Jul', value: 3000 },
    { month: 'Aug', value: 4200 },
    { month: 'Sep', value: 3800 },
    { month: 'Oct', value: 4700 },
    { month: 'Nov', value: 3900 },
    { month: 'Dec', value: 4900 }
  ];

  // RECENT ORDERS
  recentOrders = [
    {
      id: 'ORD001',
      client: 'Lakshmi Textiles',
      product: 'Cotton Saree',
      quantity: 500,
      orderDate: '20-10-2026',
      deliveryDate: '10-11-2026',
      status: 'In Progress'
    },
    {
      id: 'ORD002',
      client: 'Kumar Handlooms',
      product: 'Silk Saree',
      quantity: 300,
      orderDate: '18-10-2026',
      deliveryDate: '05-11-2026',
      status: 'Completed'
    },
    {
      id: 'ORD003',
      client: 'Murugan Textiles',
      product: 'Cotton Dhoti',
      quantity: 200,
      orderDate: '22-10-2026',
      deliveryDate: '15-11-2026',
      status: 'Pending'
    },
    {
      id: 'ORD004',
      client: 'Raja Textiles',
      product: 'Silk Saree',
      quantity: 400,
      orderDate: '23-10-2026',
      deliveryDate: '18-11-2026',
      status: 'In Progress'
    },
    {
      id: 'ORD005',
      client: 'Anand Fabrics',
      product: 'Cotton Fabric',
      quantity: 600,
      orderDate: '24-10-2026',
      deliveryDate: '20-11-2026',
      status: 'Completed'
    }
  ];

  // ==================== MODAL & FORM STATE ====================
  isModalOpen = false;
  modalTitle = '';
  modalType = ''; 
  
  formData = {
    photo: '',
    handloomName: '',
    username: '',
    password: '',
    mail: '',
    phone: '',
    accountNo: '',
  };

  isLoomModalOpen:boolean = false;

  loomForm :any;
  orderForm:any;
  weaverList:any = [];
  loomList:any = ["SuperCast","Double Beam","underPick","OverPick"];
  orderList:any = ["cotton","polyster","mixed"]
  warperList:any=[];
  isOrderFormOpen :boolean = false;
  constructor(private router: Router,
    private cdr: ChangeDetectorRef,
    private genericData :GenericData,
    private genericApi :GenericApi
  ) {

  }

  // ORDER DONUT GRAPH
  get donutBackground(): string {
    if (this.totalOrders <= 0) {
      return '#e9eef3';
    }

    const progress =
      (this.inProgressOrders / this.totalOrders) * 100;

    const completed =
      (this.completedOrders / this.totalOrders) * 100;

    const completedEnd = progress + completed;

    return `conic-gradient(
      #f0ae42 0% ${progress}%,
      #2aaa72 ${progress}% ${completedEnd}%,
      #e35b5b ${completedEnd}% 100%
    )`;
  }

 getLoomsCount = () => {
  this.genericData.openLoader();
  this.genericApi.getAllLoomsCount().subscribe((res:any)=>{
    this.genericData.hideLoader();
    this.totalLooms = res?.count;
  },
  er=>{
    console.error(er);
     this.genericData.hideLoader();
  })
 } 


initaiateDataSetUp(){
  this.genericData.openLoader();
  const reultes = forkJoin([this.genericApi.getAllWeavers(),this.genericApi.getAllWarpers(),this.genericApi.getAllLoomsCount(),this.genericApi.getOrderCount(this.handloomName)]).subscribe((data:any)=>{
    this.genericData.hideLoader();
    if(data.length){
      this.weaverList = data[0];
      this.warperList = data[1];
      this.totalLooms = data[2]?.loomsCount;
      this.totalOrders = data[3]?.orderCount;
    }
  },er=>{
    this.genericData.hideLoader();
    console.log(er);
  })
}

//getAllEmployeesCount.
getAllEmployeesCount = () =>{
  this.genericData.openLoader();
  this.genericApi.getAllEmployeesCount().subscribe((res:any)=>{
    this.genericData.hideLoader();
    console.log(res,"getAllEmployeesCount");
    this.totalWeavers = res?.weaverCount;
    this.totalWarpers = res?.warperCount;
    this.totalDyers = res?.dyerCount;
    this.cdr.detectChanges();
  },
  (er)=>{
    this.genericData.hideLoader();
    console.log(er);
  })
}
createLoomForm = (handloomName: string) => {
  this.loomForm = new FormGroup({
    weaverName : new FormControl(''),
    loomType : new FormControl(''),
    handloomName : new FormControl(handloomName),
  })
}

createOrderForm = () =>{
  this.orderForm = new FormGroup({
    handloomName : new FormControl(this.handloomName),
    orderName : new FormControl(""),
    totalMts:new FormControl(""),
    orderType:new FormControl(""),
    orderHolder:new FormControl(""),
    orderColor:new FormControl(""),
    orderPhoneNo:new FormControl("")
  })
}

//getAdminProfile photo.
getAdminProfilePhoto = ()=>{
  this.genericData.openLoader();
  this.genericApi.getAdminPhoto(this.handloomName).subscribe((res:any)=>{
    this.genericData.hideLoader();
    if(res?.adminPhoto){
      this.adminPhoto = res?.adminPhoto;
      this.cdr.detectChanges();
    }
  },er=>{
    this.genericData.hideLoader();
    console.error(er);
  })
}

  ngOnInit(): void {
    const adminData = this.genericData.getSessionAdminData();
    if(adminData != null){
      this.handloomName = JSON.parse(adminData)?.handloomName;
    }
    this.createLoomForm(this.handloomName);
    this.createOrderForm();
    this.cdr.markForCheck();
    this.getAllEmployeesCount();
    this.initaiateDataSetUp();
    this.getAdminProfilePhoto();
  }
  // ORDER STATUS COLORS
  getStatusClass(status: string): string {
    switch (status) {
      case 'In Progress':
        return 'status-progress';
      case 'Completed':
        return 'status-completed';
      case 'Pending':
        return 'status-pending';
      default:
        return '';
    }
  }

  // NAVIGATION & MODAL CONTROLLERS
  navigateTo(path: string): void {
    if (path === '/admin/weavers') {
      this.openModal('Add New Weaver', 'weaver');
    } else if (path === '/admin/dyers') {
      this.openModal('Add New Dyer', 'dyer');
    } else if (path === '/admin/warpers') {
      this.openModal('Add New Warper', 'warper');
    } 
    else if (path === '/admin/client') {
      this.openModal('Create New Client', 'client');
    }
    else {
      this.router.navigate([path]);
    }
  }

  openModal(title: string, type: string): void {
    this.modalTitle = title;
    this.modalType = type;
    this.resetForm();
    this.isModalOpen = true;
    this.formData = {...this.formData, handloomName: this.handloomName};
  }

  closeModal(): void {
    this.isModalOpen = false;
  }

  resetForm(): void {
    this.formData = {
      photo: '',
      handloomName: '',
      username: '',
      password: '',
      mail: '',
      phone: '',
      accountNo: '',
    };
  }


  updateAdmminPhoto = () =>{
    this.genericData.openLoader();
    const payload = {
      handloomName : this.handloomName,
      adminPhoto : this.adminPhoto
    }
    this.genericApi.updateProfilePhoto(payload).subscribe((res:any)=>{
      this.genericData.hideLoader();
    },er=>{
      this.genericData.hideLoader();
      console.error(er);
    })
  }

  //capture profile admin photo.
  onCaptureProfile(event:Event) :void{
    const input = event.target as HTMLInputElement;
    if(input && input.files && input.files.length>0){
      const file = input.files[0];
      const reader = new FileReader();
      reader.onload=()=>{
        this.adminPhoto = reader.result as string;
        this.cdr.detectChanges();
        this.updateAdmminPhoto();
      }
      reader.readAsDataURL(file);
    }
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input && input.files && input.files.length > 0) {
      const file = input.files[0];
      const reader=new FileReader();
      reader.onload=()=>{
        this.formData.photo = reader.result as string
        this.cdr.detectChanges();
      }
      reader.readAsDataURL(file);
    }
  }

  onFormSubmit(title : string): void {
    let titleType = this.getTitleType(title);
      this.genericData.openLoader();
      this.genericApi.saveNewWeaver(this.formData,titleType).subscribe((res:any)=>{
        console.log(res,"success");
        this.getAllEmployeesCount();
        this.getLoomsCount();
      },er=>{
        console.error(er);
      })
    this.genericData.hideLoader();
    this.closeModal();
  }

  //getTitleType.
  getTitleType = (title:string) =>{
    let titleType;
    switch(title){
      case 'Add New Weaver':
        return titleType = 'weaver';
        break;
      case 'Add New Dyer':
        return titleType = 'dyer';
        break;
      case 'Add New Warper':
        return titleType = 'warper';
        break;
      case 'Create New Order':
        return titleType = 'order';
        break;
      default:
        return titleType = '';
        break;
    }
  }

  // LOGOUT
  logout(): void {
    this.router.navigate(['/authentification']);
  }

  createLoom = () => {
   this.isLoomModalOpen = true; 
  }

  createOrder = () =>{
    this.isOrderFormOpen = true
;  }

  closeLoomModal = () => {
    this.isLoomModalOpen = false;
  }

  onLoomFormSubmit = () =>{
    this.genericData.openLoader();
    this.genericApi.addNewLoom(this.loomForm.value).subscribe((res:any)=>{
      this.genericData.hideLoader();
      console.log(res,"done");
    },er=>{
      this.genericData.hideLoader();
      console.log(er);
    })
    this.closeLoomModal();
  }

  closeOrderModal = () =>{
    this.isOrderFormOpen = false;
  }

  onOrderFormSubmit = () =>{
    this.genericData.openLoader();
    this.genericApi.addNewOrder(this.orderForm.value).subscribe((data:any)=>{
      this.genericData.hideLoader();
      console.log("order added");
      this.closeOrderModal();
    },er=>{
      console.error(er);
      this.genericData.hideLoader();
    })
  }

  assignProduction =() =>{
    console.log("assign production");
  }

}
