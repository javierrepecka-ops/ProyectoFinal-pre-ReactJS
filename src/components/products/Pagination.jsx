import BootstrapPagination from 'react-bootstrap/Pagination'

function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) {
    return null
  }

  return (
    <BootstrapPagination className="justify-content-center flex-wrap mt-4">
      <BootstrapPagination.Prev
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
      />

      {Array.from({ length: totalPages }, (_, index) => {
        const page = index + 1

        return (
          <BootstrapPagination.Item
            active={page === currentPage}
            key={page}
            onClick={() => onPageChange(page)}
          >
            {page}
          </BootstrapPagination.Item>
        )
      })}

      <BootstrapPagination.Next
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
      />
    </BootstrapPagination>
  )
}

export default Pagination
