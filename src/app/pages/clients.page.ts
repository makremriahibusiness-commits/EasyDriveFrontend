import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService, Client } from '../api.service';

@Component({
  standalone:true,
  imports:[CommonModule,FormsModule],
  template:`
    <div class="page-heading"><div><div class="eyebrow">RELATION CLIENT <span>•</span> {{clients.length}} CLIENTS</div><h1>Nos clients</h1><p>Retrouvez les profils et suivez leur fidélité.</p></div><button class="button primary" (click)="showForm=!showForm">＋ &nbsp; Ajouter un client</button></div>
    <section class="panel booking-panel" *ngIf="showForm"><div class="panel-head"><div><h2>Nouveau client</h2><p>Enregistrez son identité et les informations de son permis.</p></div><button class="row-more" (click)="showForm=false">×</button></div><form (ngSubmit)="create()"><div class="booking-grid"><label>Prénom<input name="first" [(ngModel)]="draft.prenom" required></label><label>Nom<input name="last" [(ngModel)]="draft.nom" required></label><label>CIN<input name="cin" [(ngModel)]="draft.cin" required></label><label>Date de naissance<input name="birth" type="date" [(ngModel)]="draft.dateNaissance" required></label><label>E-mail<input name="email" type="email" [(ngModel)]="draft.email" required></label><label>Téléphone<input name="phone" [(ngModel)]="draft.telephone"></label><label>Numéro du permis<input name="license" [(ngModel)]="draft.numeroPermis" required></label><label>Expiration du permis<input name="expiry" type="date" [(ngModel)]="draft.dateExpirationPermis" required></label></div><div class="booking-footer"><span class="form-message">{{notice}}</span><button class="button primary" type="submit">Enregistrer le client</button></div></form></section>
    <div class="toolbar"><label class="search"><span>⌕</span><input [(ngModel)]="query" placeholder="Nom, CIN ou adresse e-mail…"></label><select [(ngModel)]="category"><option value="">Toutes les catégories</option><option>STANDARD</option><option>FIDELE</option><option>VIP</option></select><span class="results-count">{{filtered.length}} clients</span></div><div class="notice" *ngIf="notice && !showForm">{{notice}}</div>
    <section class="panel table-panel"><table><thead><tr><th>CLIENT</th><th>CONTACT</th><th>PERMIS DE CONDUIRE</th><th>CATÉGORIE</th><th>INSCRIPTION</th><th></th></tr></thead><tbody><tr *ngFor="let c of filtered"><td><div class="client-cell"><span class="client-avatar">{{initials(c)}}</span><div><b>{{c.prenom}} {{c.nom}}</b><small>CIN {{c.cin}}</small></div></div></td><td><b class="contact-email">{{c.email}}</b><small class="contact-phone">{{c.telephone}}</small></td><td><b>{{c.numeroPermis}}</b><small class="license" [class.expired]="expired(c.dateExpirationPermis)">{{expired(c.dateExpirationPermis)?'Expiré':'Valide jusqu’au '+(c.dateExpirationPermis|date:'dd/MM/yyyy')}}</small></td><td><span class="category-badge" [class.vip]="c.categorieClient==='VIP'" [class.loyal]="c.categorieClient==='FIDELE'">{{c.categorieClient}}</span></td><td>{{c.dateInscription || '—'}}</td><td><button class="row-more" aria-label="Actions">···</button></td></tr></tbody></table><div class="empty-state" *ngIf="!filtered.length">Aucun client ne correspond à votre recherche.</div><div class="table-footer">Affichage de <b>{{filtered.length}}</b> sur <b>{{clients.length}}</b> clients <span>‹ &nbsp; 1 &nbsp; ›</span></div></section>`
})
export class ClientsPage implements OnInit {
  private api=inject(ApiService); clients:Client[]=[]; query=''; category=''; notice=''; showForm=false;
  draft:any={cin:'',nom:'',prenom:'',dateNaissance:'',email:'',telephone:'',adresse:'',numeroPermis:'',dateExpirationPermis:'',categorieClient:'STANDARD',dateInscription:new Date().toISOString().slice(0,10)};
  ngOnInit(){this.reload()}
  reload(){this.api.clients().subscribe({next:c=>this.clients=c,error:()=>this.notice='Impossible de joindre l’API. Vérifiez que les services sont démarrés.'})}
  get filtered(){return this.clients.filter(c=>(!this.query||`${c.prenom} ${c.nom} ${c.cin} ${c.email}`.toLowerCase().includes(this.query.toLowerCase()))&&(!this.category||c.categorieClient===this.category))}
  create(){this.notice='';this.api.createClient(this.draft).subscribe({next:c=>{this.clients=[...this.clients,c];this.showForm=false;this.notice='Client ajouté.'},error:e=>this.notice=e.error?.message||'Vérifiez les informations et les champs obligatoires.'})}
  initials(c:Client){return (c.prenom[0]+c.nom[0]).toUpperCase()}
  expired(d:string){return !!d&&new Date(d)<new Date()}
}
