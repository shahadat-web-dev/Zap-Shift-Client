import useAuth from '../hooks/useAuth';
import useRole from '../hooks/useRole';
import Forbidden from '../components/Forbidden/Forbidden';

const AdminRoute = ({children}) => {
  const { loading} = useAuth();
  const {role , roleLoading} = useRole();
 
  if(loading || roleLoading){
    return <Forbidden></Forbidden>
  }

  if(role !== 'admin'){
    return <Forbidden></Forbidden>
  }

  return children;
};

export default AdminRoute;