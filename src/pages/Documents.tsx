import { useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import {
  Search,
  Upload,
  Filter,
  Download,
  Eye,
  MoreHorizontal,
  FolderOpen,
  FileText,
  File,
  Image,
  Grid,
  List,
  Folder,
  ChevronRight,
  Star,
  StarOff,
  Trash2,
  Edit,
  Share2,
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

interface Document {
  id: string;
  name: string;
  type: 'pdf' | 'doc' | 'xls' | 'img' | 'folder';
  category: 'policies' | 'templates' | 'reports' | 'contracts' | 'hr' | 'finance';
  size?: string;
  modifiedBy: string;
  modifiedDate: string;
  starred: boolean;
  shared: boolean;
}

const mockDocuments: Document[] = [
  {
    id: '1',
    name: 'Politiques RH',
    type: 'folder',
    category: 'policies',
    modifiedBy: 'Marie Dupont',
    modifiedDate: '2024-01-15',
    starred: true,
    shared: true,
  },
  {
    id: '2',
    name: 'Modèles de contrats',
    type: 'folder',
    category: 'templates',
    modifiedBy: 'Marie Dupont',
    modifiedDate: '2024-01-10',
    starred: true,
    shared: false,
  },
  {
    id: '3',
    name: 'Rapport annuel 2023.pdf',
    type: 'pdf',
    category: 'reports',
    size: '2.5 MB',
    modifiedBy: 'Jean Martin',
    modifiedDate: '2024-01-05',
    starred: false,
    shared: true,
  },
  {
    id: '4',
    name: 'Procédure de dépenses.pdf',
    type: 'pdf',
    category: 'policies',
    size: '450 KB',
    modifiedBy: 'Sophie Bernard',
    modifiedDate: '2024-01-03',
    starred: true,
    shared: true,
  },
  {
    id: '5',
    name: 'Template contrat CDD.docx',
    type: 'doc',
    category: 'templates',
    size: '125 KB',
    modifiedBy: 'Marie Dupont',
    modifiedDate: '2023-12-20',
    starred: false,
    shared: false,
  },
  {
    id: '6',
    name: 'Budget 2024.xlsx',
    type: 'xls',
    category: 'finance',
    size: '890 KB',
    modifiedBy: 'Jean Martin',
    modifiedDate: '2023-12-15',
    starred: true,
    shared: true,
  },
  {
    id: '7',
    name: 'Organigramme.png',
    type: 'img',
    category: 'hr',
    size: '1.2 MB',
    modifiedBy: 'Claire Moreau',
    modifiedDate: '2023-12-10',
    starred: false,
    shared: true,
  },
  {
    id: '8',
    name: 'Guide sécurité terrain.pdf',
    type: 'pdf',
    category: 'policies',
    size: '3.1 MB',
    modifiedBy: 'Pierre Leroy',
    modifiedDate: '2023-12-05',
    starred: false,
    shared: true,
  },
];

const typeIcons = {
  pdf: FileText,
  doc: FileText,
  xls: FileText,
  img: Image,
  folder: Folder,
};

const typeColors = {
  pdf: 'text-destructive',
  doc: 'text-info',
  xls: 'text-success',
  img: 'text-warning',
  folder: 'text-primary',
};

const categoryLabels = {
  policies: 'Politiques',
  templates: 'Modèles',
  reports: 'Rapports',
  contracts: 'Contrats',
  hr: 'RH',
  finance: 'Finance',
};

const Documents = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('list');
  const [isUploadOpen, setIsUploadOpen] = useState(false);

  const filteredDocuments = mockDocuments.filter((doc) => {
    const matchesSearch = doc.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || doc.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const starredDocs = mockDocuments.filter((d) => d.starred);
  const folders = mockDocuments.filter((d) => d.type === 'folder');
  const files = mockDocuments.filter((d) => d.type !== 'folder');

  const DocumentCard = ({ doc }: { doc: Document }) => {
    const Icon = typeIcons[doc.type];

    return (
      <Card className="hover:shadow-md transition-all cursor-pointer group">
        <CardContent className="p-4">
          <div className="flex items-start justify-between mb-3">
            <div className={cn('w-12 h-12 rounded-lg bg-muted flex items-center justify-center', typeColors[doc.type])}>
              <Icon className="w-6 h-6" />
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="opacity-0 group-hover:opacity-100 transition-opacity">
                  <MoreHorizontal className="w-4 h-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>
                  <Eye className="w-4 h-4 mr-2" />
                  Ouvrir
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Download className="w-4 h-4 mr-2" />
                  Télécharger
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Share2 className="w-4 h-4 mr-2" />
                  Partager
                </DropdownMenuItem>
                <DropdownMenuItem>
                  {doc.starred ? <StarOff className="w-4 h-4 mr-2" /> : <Star className="w-4 h-4 mr-2" />}
                  {doc.starred ? 'Retirer des favoris' : 'Ajouter aux favoris'}
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <Edit className="w-4 h-4 mr-2" />
                  Renommer
                </DropdownMenuItem>
                <DropdownMenuItem className="text-destructive">
                  <Trash2 className="w-4 h-4 mr-2" />
                  Supprimer
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
          <h4 className="font-medium text-sm mb-1 truncate">{doc.name}</h4>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            {doc.size && <span>{doc.size}</span>}
            {doc.size && <span>•</span>}
            <span>{doc.modifiedDate}</span>
          </div>
          <div className="flex items-center gap-2 mt-3">
            {doc.starred && <Star className="w-3 h-3 text-warning fill-warning" />}
            {doc.shared && <Share2 className="w-3 h-3 text-info" />}
            <Badge variant="outline" className="text-xs font-normal ml-auto">
              {categoryLabels[doc.category]}
            </Badge>
          </div>
        </CardContent>
      </Card>
    );
  };

  return (
    <DashboardLayout>
      <div className="animate-fade-in">
        {/* Page Header */}
        <div className="page-header flex items-center justify-between">
          <div>
            <h1 className="page-title">Bibliothèque de documents</h1>
            <p className="page-subtitle">Gérer tous les documents de l'organisation</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <FolderOpen className="w-4 h-4 mr-2" />
              Nouveau dossier
            </Button>
            <Dialog open={isUploadOpen} onOpenChange={setIsUploadOpen}>
              <DialogTrigger asChild>
                <Button size="sm">
                  <Upload className="w-4 h-4 mr-2" />
                  Télécharger
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle>Télécharger un document</DialogTitle>
                  <DialogDescription>
                    Ajoutez un nouveau document à la bibliothèque
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 pt-4">
                  <div className="space-y-2">
                    <Label>Catégorie</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Sélectionner une catégorie" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="policies">Politiques</SelectItem>
                        <SelectItem value="templates">Modèles</SelectItem>
                        <SelectItem value="reports">Rapports</SelectItem>
                        <SelectItem value="contracts">Contrats</SelectItem>
                        <SelectItem value="hr">RH</SelectItem>
                        <SelectItem value="finance">Finance</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Fichier</Label>
                    <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:bg-muted/50 cursor-pointer transition-colors">
                      <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                      <p className="text-sm text-muted-foreground">
                        Glissez-déposez ou cliquez pour sélectionner
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        PDF, DOC, XLS, images (max. 25 MB)
                      </p>
                    </div>
                  </div>
                  <div className="flex justify-end gap-2 pt-4">
                    <Button variant="outline" onClick={() => setIsUploadOpen(false)}>
                      Annuler
                    </Button>
                    <Button onClick={() => setIsUploadOpen(false)}>
                      Télécharger
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
          <FolderOpen className="w-4 h-4" />
          <span className="hover:text-foreground cursor-pointer">Documents</span>
          <ChevronRight className="w-4 h-4" />
          <span className="text-foreground">Tous les fichiers</span>
        </div>

        {/* Quick Access */}
        {starredDocs.length > 0 && (
          <div className="mb-6">
            <h3 className="text-sm font-medium mb-3 flex items-center gap-2">
              <Star className="w-4 h-4 text-warning" />
              Favoris
            </h3>
            <div className="flex gap-3 overflow-x-auto pb-2">
              {starredDocs.slice(0, 4).map((doc) => {
                const Icon = typeIcons[doc.type];
                return (
                  <div
                    key={doc.id}
                    className="flex items-center gap-2 px-3 py-2 bg-card border border-border rounded-lg cursor-pointer hover:bg-muted/50 transition-colors flex-shrink-0"
                  >
                    <Icon className={cn('w-4 h-4', typeColors[doc.type])} />
                    <span className="text-sm">{doc.name}</span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Filters and View Toggle */}
        <div className="bg-card rounded-lg border border-border p-4 mb-6">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex gap-4 flex-1 w-full md:w-auto">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Rechercher des documents..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                <SelectTrigger className="w-[150px]">
                  <Filter className="w-4 h-4 mr-2" />
                  <SelectValue placeholder="Catégorie" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Toutes</SelectItem>
                  <SelectItem value="policies">Politiques</SelectItem>
                  <SelectItem value="templates">Modèles</SelectItem>
                  <SelectItem value="reports">Rapports</SelectItem>
                  <SelectItem value="contracts">Contrats</SelectItem>
                  <SelectItem value="hr">RH</SelectItem>
                  <SelectItem value="finance">Finance</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center gap-1 border rounded-lg p-1">
              <Button
                variant={viewMode === 'grid' ? 'secondary' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('grid')}
              >
                <Grid className="w-4 h-4" />
              </Button>
              <Button
                variant={viewMode === 'list' ? 'secondary' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('list')}
              >
                <List className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Documents */}
        {viewMode === 'grid' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredDocuments.map((doc) => (
              <DocumentCard key={doc.id} doc={doc} />
            ))}
          </div>
        ) : (
          <div className="bg-card rounded-lg border border-border">
            <Table>
              <TableHeader>
                <TableRow className="data-table-header">
                  <TableHead>Nom</TableHead>
                  <TableHead>Catégorie</TableHead>
                  <TableHead>Taille</TableHead>
                  <TableHead>Modifié par</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredDocuments.map((doc) => {
                  const Icon = typeIcons[doc.type];
                  return (
                    <TableRow key={doc.id} className="hover:bg-muted/50 cursor-pointer">
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Icon className={cn('w-5 h-5', typeColors[doc.type])} />
                          <div className="flex items-center gap-2">
                            <span className="font-medium text-sm">{doc.name}</span>
                            {doc.starred && <Star className="w-3 h-3 text-warning fill-warning" />}
                            {doc.shared && <Share2 className="w-3 h-3 text-info" />}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className="font-normal">
                          {categoryLabels[doc.category]}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {doc.size || '—'}
                      </TableCell>
                      <TableCell className="text-sm">{doc.modifiedBy}</TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {doc.modifiedDate}
                      </TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreHorizontal className="w-4 h-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>
                              <Eye className="w-4 h-4 mr-2" />
                              Ouvrir
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Download className="w-4 h-4 mr-2" />
                              Télécharger
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Share2 className="w-4 h-4 mr-2" />
                              Partager
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="text-destructive">
                              <Trash2 className="w-4 h-4 mr-2" />
                              Supprimer
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
            <div className="p-4 border-t border-border text-sm text-muted-foreground">
              {filteredDocuments.length} élément(s) • {folders.length} dossier(s), {files.length} fichier(s)
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default Documents;
