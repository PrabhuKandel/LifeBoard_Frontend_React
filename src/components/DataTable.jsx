import Box from '@mui/material/Box';
import { DataGrid} from '@mui/x-data-grid';


  export default function DataTable({rows, columns, pageSize=5}) {
  return (
    <Box sx={{  width: '100%' }}>
      <DataGrid
        rows={rows}
        columns={columns}
         sx={{
     '& .MuiDataGrid-columnHeaderTitle': {
        fontWeight: 'bold',
        textTransform: 'uppercase',
       
      },    
  }}
        initialState={{
          pagination: {
            paginationModel: {
              pageSize: pageSize,
            },
          },
        }}
        pageSizeOptions={[5]}
        // checkboxSelection
        disableRowSelectionOnClick


      />
    </Box>
  );
}



