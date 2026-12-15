import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ZkitService } from '@app/services/zkit.service';
import Swal from 'sweetalert2';
export interface centros{
  centro: string;
}
export interface almacenes{
  centro: string;
  almacen: string;
}

@Component({
  selector: 'app-zkit-stock',
  templateUrl: './zkit-stock.component.html',
  styleUrls: ['./zkit-stock.component.css']
})

export class ZkitStockComponent implements OnInit {

    zkitItems: String [] = [];
    centros: centros[] = [{centro: "B220"}, {centro: "B320"}];
    almacenes: almacenes[] = [{centro: "B220", almacen: "B221"}, {centro: "B320", almacen: "B321"}]; 
    almacenesFiltrados: almacenes[] = [];
    selectedZkit: String = "";
    selectedAlmacen: String = "";
    selectedCentro: String = "";
    loading = false;
    constructor(private zkitService: ZkitService, private router: Router) {
      this.zkitService.getFamilias().subscribe(zk => {
        this.zkitItems = zk;
      });
    }
  
    ngOnInit(): void {
    }

    onCentroChange(centro: string) {
      this.almacenesFiltrados = this.almacenes.filter(a => a.centro === this.selectedCentro);
      
      // si el centro tiene un solo almacén lo selecciono directo; si no, limpio la selección
      //this.selectedAlmacen = this.almacenesFiltrados.length === 1 ? this.almacenesFiltrados[0].almacen : "";
   }
  
    enviar(){
      if(this.selectedAlmacen === "" || this.selectedCentro === "" || this.selectedZkit ===""){
        Swal.fire({
                  icon: 'error',
                  title: 'Upps',
                  text: "Debe seleccionar el la familia, el centro y almacen"
                });
      }else{
        this.loading = true;
        this.router.navigate(["zkitArmado", this.selectedZkit], {
          queryParams: { centro: this.selectedCentro, almacen: this.selectedAlmacen, zkitStock: 1 }
        });
      }
      
    }

}
